import { PSEUDOCODE_LINES } from '../engine/nQueensSteps.js'

function CodeViewer({ activeLine }) {
  return (
    <article className="panel space-y-3">
      <h2 className="panel-title">Code Sync View</h2>

      <div className="space-y-1.5 rounded-xl border border-slate-600/40 bg-slate-900/70 p-3 md:p-4">
        {PSEUDOCODE_LINES.map((line) => {
          const isActive = line.number === activeLine

          return (
            <div
              key={line.number}
              className={`grid grid-cols-[2rem_1fr] items-start gap-2 rounded-lg px-2 py-1.5 transition ${
                isActive
                  ? 'border border-sky-300/70 bg-sky-500/20 text-sky-100'
                  : 'border border-transparent text-slate-300'
              }`}
            >
              <span className="mono text-right text-xs text-slate-400">{line.number}</span>
              <span className="mono text-xs md:text-[13px]">{line.text}</span>
            </div>
          )
        })}
      </div>
    </article>
  )
}

export default CodeViewer
