const buildClasses = ({
  baseColor,
  isCurrent,
  isConflict,
  isSafe,
  isFocus,
  isSolution,
}) => {
  const classes = [
    'relative aspect-square overflow-hidden border border-slate-700/40 transition-all duration-200 ease-out',
    baseColor,
  ]

  if (isFocus) {
    classes.push('bg-sky-500/20')
  }

  if (isConflict) {
    classes.push('bg-rose-500/30')
  }

  if (isSafe || isSolution) {
    classes.push('bg-emerald-500/25')
  }

  if (isCurrent) {
    classes.push('z-10 ring-2 ring-sky-300 ring-offset-1 ring-offset-slate-900')
  }

  return classes.join(' ')
}

function Cell({
  row,
  col,
  hasQueen,
  isCurrent,
  isConflict,
  isSafe,
  isFocus,
  isSolution,
  showRemoveGhost,
}) {
  const baseColor = (row + col) % 2 === 0 ? 'bg-slate-200/75' : 'bg-slate-300/65'
  const classes = buildClasses({
    baseColor,
    isCurrent,
    isConflict,
    isSafe,
    isFocus,
    isSolution,
  })

  return (
    <div className={classes}>
      <span className="pointer-events-none absolute left-1 top-1 mono text-[10px] text-slate-500/90">
        {row},{col}
      </span>

      {showRemoveGhost ? (
        <span className="queen-ghost pointer-events-none absolute inset-0 grid place-items-center text-2xl text-amber-700 md:text-3xl">
          ♛
        </span>
      ) : null}

      {hasQueen ? (
        <span className="queen-token pointer-events-none absolute inset-0 grid place-items-center text-2xl text-slate-900 drop-shadow-[0_3px_6px_rgba(0,0,0,0.4)] md:text-3xl">
          ♛
        </span>
      ) : null}
    </div>
  )
}

export default Cell
