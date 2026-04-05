import {
  FastForward,
  Pause,
  Play,
  RefreshCw,
  SkipForward,
  StepForward,
} from 'lucide-react'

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
  isPlaying,
  isFinished,
  isPausedForSolution,
  onStart,
  onPause,
  onResume,
  onReset,
  onStepForward,
  onContinueToNext,
}) {
  return (
    <section className="panel h-full">
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={onStart} className={buttonClass('primary')}>
          <Play className="mr-1.5 inline h-4 w-4" />
          Start
        </button>
        <button type="button" onClick={onPause} disabled={!isPlaying} className={buttonClass('pause', !isPlaying)}>
          <Pause className="mr-1.5 inline h-4 w-4" />
          Pause
        </button>
        <button
          type="button"
          onClick={onResume}
          disabled={isPlaying || isFinished}
          className={buttonClass('positive', isPlaying || isFinished)}
        >
          <FastForward className="mr-1.5 inline h-4 w-4" />
          Resume
        </button>
        <button type="button" onClick={onReset} className={buttonClass('neutral')}>
          <RefreshCw className="mr-1.5 inline h-4 w-4" />
          Reset
        </button>
        <button
          type="button"
          onClick={onStepForward}
          disabled={isFinished}
          className={buttonClass('neutral', isFinished)}
        >
          <StepForward className="mr-1.5 inline h-4 w-4" />
          Step Forward
        </button>
        <button
          type="button"
          onClick={onContinueToNext}
          disabled={!isPausedForSolution || isFinished}
          className={buttonClass('positive', !isPausedForSolution || isFinished)}
        >
          <SkipForward className="mr-1.5 inline h-4 w-4" />
          Next Solution
        </button>
      </div>
    </section>
  )
}

export default Controls
