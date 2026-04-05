function PlaybackSettings({
  n,
  speed,
  delayMs,
  onChangeN,
  onChangeSpeed,
}) {
  return (
    <section className="panel grid gap-4 lg:grid-cols-2">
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
    </section>
  )
}

export default PlaybackSettings
