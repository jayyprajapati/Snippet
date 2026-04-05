const makeRange = (start, end) => {
  const values = []
  for (let value = start; value <= end; value += 1) {
    values.push(value)
  }
  return values
}

function SetStrip({ title, values, activeValues, tone }) {
  const active = new Set(activeValues)
  const activeToneClass =
    tone === 'sky'
      ? 'border-sky-300/70 bg-sky-500/24 text-sky-100'
      : tone === 'emerald'
        ? 'border-emerald-300/70 bg-emerald-500/24 text-emerald-100'
        : 'border-rose-300/70 bg-rose-500/24 text-rose-100'

  return (
    <section className="space-y-1.5">
      <div className="flex items-center justify-between">
        <h4 className="mono text-xs uppercase tracking-[0.16em] text-slate-300">{title}</h4>
        <span className="mono text-[11px] text-slate-400">{activeValues.length} active</span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {values.map((value) => {
          const isActive = active.has(value)

          return (
            <span
              key={`${title}-${value}`}
              className={`mono rounded-md border px-2 py-0.5 text-[11px] transition ${
                isActive
                  ? activeToneClass
                  : 'border-slate-600/50 bg-slate-800/60 text-slate-400'
              }`}
            >
              {value}
            </span>
          )
        })}
      </div>
    </section>
  )
}

function StatePanel({
  n,
  currentStep,
  isPlaying,
  isFinished,
  isPausedForSolution,
  solutionsFound,
}) {
  const row = currentStep.action === 'solution' ? 'Solved' : currentStep.row
  const col = currentStep.col >= 0 ? currentStep.col : '-'
  const columns = makeRange(0, n - 1)
  const diag1Domain = makeRange(-(n - 1), n - 1)
  const diag2Domain = makeRange(0, 2 * (n - 1))

  return (
    <article className="panel space-y-4">
      <h2 className="panel-title">State Tracking</h2>

      <div className="grid gap-2 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-600/40 bg-slate-900/70 p-3">
          <p className="mono text-[11px] uppercase tracking-[0.16em] text-slate-400">Current Row</p>
          <p className="mono mt-1 text-lg font-medium text-slate-100">{row}</p>
        </div>
        <div className="rounded-xl border border-slate-600/40 bg-slate-900/70 p-3">
          <p className="mono text-[11px] uppercase tracking-[0.16em] text-slate-400">Current Col</p>
          <p className="mono mt-1 text-lg font-medium text-slate-100">{col}</p>
        </div>
        <div className="rounded-xl border border-slate-600/40 bg-slate-900/70 p-3">
          <p className="mono text-[11px] uppercase tracking-[0.16em] text-slate-400">Solutions</p>
          <p className="mono mt-1 text-lg font-medium text-slate-100">{solutionsFound}</p>
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-3">
        <StatusTag label="Playback" value={isPlaying ? 'Running' : 'Paused'} tone={isPlaying ? 'sky' : 'slate'} />
        <StatusTag
          label="Mode"
          value={isPausedForSolution ? 'Solution Pause' : 'Exploration'}
          tone={isPausedForSolution ? 'emerald' : 'slate'}
        />
        <StatusTag label="Complete" value={isFinished ? 'Yes' : 'No'} tone={isFinished ? 'emerald' : 'slate'} />
      </div>

      <SetStrip title="Columns Set" values={columns} activeValues={currentStep.cols} tone="sky" />
      <SetStrip title="diag1 Set (row-col)" values={diag1Domain} activeValues={currentStep.diag1} tone="emerald" />
      <SetStrip title="diag2 Set (row+col)" values={diag2Domain} activeValues={currentStep.diag2} tone="rose" />
    </article>
  )
}

function StatusTag({ label, value, tone }) {
  const toneClass =
    tone === 'sky'
      ? 'border-sky-300/60 bg-sky-500/16 text-sky-100'
      : tone === 'emerald'
        ? 'border-emerald-300/60 bg-emerald-500/16 text-emerald-100'
        : 'border-slate-500/60 bg-slate-700/40 text-slate-200'

  return (
    <div className={`rounded-xl border p-2.5 ${toneClass}`}>
      <p className="mono text-[10px] uppercase tracking-[0.15em] opacity-80">{label}</p>
      <p className="mono text-xs font-medium">{value}</p>
    </div>
  )
}

export default StatePanel
