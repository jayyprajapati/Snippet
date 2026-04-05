const buttonClass = (tone, disabled = false) => {
  if (disabled) {
    return 'btn cursor-not-allowed border-slate-600/50 bg-slate-800/50 text-slate-500'
  }

  if (tone === 'primary') {
    return 'btn border-sky-300/55 bg-sky-500/22 text-sky-100 hover:border-sky-200 hover:bg-sky-500/30'
  }

  if (tone === 'pause') {
    return 'btn border-amber-300/55 bg-amber-500/20 text-amber-100 hover:border-amber-200 hover:bg-amber-500/28'
  }

  if (tone === 'positive') {
    return 'btn border-emerald-300/55 bg-emerald-500/20 text-emerald-100 hover:border-emerald-200 hover:bg-emerald-500/28'
  }

  return 'btn border-slate-400/55 bg-slate-700/45 text-slate-100 hover:border-slate-300 hover:bg-slate-600/45'
}

function Controls({
  n,
  speed,
  delayMs,
  isPlaying,
  isFinished,
  isPausedForSolution,
  onChangeN,
  onChangeSpeed,
  onStart,
  onPause,
  onResume,
  onReset,
  onStepForward,
  onContinueToNext,
}) {
  return (
    <section className="panel space-y-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <label className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="panel-title">Board Size (N)</span>
            <span className="mono rounded-md border border-slate-500/50 bg-slate-800/75 px-2 py-1 text-xs text-slate-100">
              {n} x {n}
            </span>
          </div>
          <input
            type="range"
            min="4"
            max="10"
            step="1"
            value={n}
            onChange={(event) => onChangeN(Number(event.target.value))}
            className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-700 accent-sky-400"
            aria-label="Board size"
          />
          <p className="mono text-xs text-slate-400">Range: 4 to 10 queens</p>
        </label>

        <label className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="panel-title">Speed</span>
            <span className="mono rounded-md border border-slate-500/50 bg-slate-800/75 px-2 py-1 text-xs text-slate-100">
              {delayMs}ms/step
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="100"
            step="1"
            value={speed}
            onChange={(event) => onChangeSpeed(Number(event.target.value))}
            className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-700 accent-emerald-400"
            aria-label="Playback speed"
          />
          <p className="mono text-xs text-slate-400">Left = slower, Right = faster</p>
        </label>
      </div>

      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={onStart} className={buttonClass('primary')}>
          Start
        </button>
        <button type="button" onClick={onPause} disabled={!isPlaying} className={buttonClass('pause', !isPlaying)}>
          Pause
        </button>
        <button
          type="button"
          onClick={onResume}
          disabled={isPlaying || isFinished}
          className={buttonClass('positive', isPlaying || isFinished)}
        >
          Resume
        </button>
        <button type="button" onClick={onReset} className={buttonClass('neutral')}>
          Reset
        </button>
        <button
          type="button"
          onClick={onStepForward}
          disabled={isFinished}
          className={buttonClass('neutral', isFinished)}
        >
          Step Forward
        </button>
        <button
          type="button"
          onClick={onContinueToNext}
          disabled={!isPausedForSolution || isFinished}
          className={buttonClass('positive', !isPausedForSolution || isFinished)}
        >
          Next Solution
        </button>
      </div>
    </section>
  )
}

export default Controls
