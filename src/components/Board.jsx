import { useMemo } from 'react'
import Cell from './Cell.jsx'

const toKey = (row, col) => `${row}:${col}`

const toSet = (cells = []) => new Set(cells.map(([row, col]) => toKey(row, col)))

function Board({ n, step, lastRemoved }) {
  const boardSnapshot = step?.boardSnapshot ?? Array(n).fill(-1)

  const conflictSet = useMemo(() => toSet(step?.conflictCells), [step?.conflictCells])
  const columnFocusSet = useMemo(() => toSet(step?.focus?.column), [step?.focus?.column])
  const diag1FocusSet = useMemo(() => toSet(step?.focus?.diag1), [step?.focus?.diag1])
  const diag2FocusSet = useMemo(() => toSet(step?.focus?.diag2), [step?.focus?.diag2])

  const currentKey =
    typeof step?.row === 'number' && typeof step?.col === 'number' && step.col >= 0
      ? toKey(step.row, step.col)
      : null

  const safeKey = step?.safeCell ? toKey(step.safeCell[0], step.safeCell[1]) : null
  const removedKey = lastRemoved ? toKey(lastRemoved.row, lastRemoved.col) : null
  const isSolution = step?.action === 'solution'

  return (
    <div className="mx-auto w-full max-w-[40rem]">
      <div className="mb-1 grid text-center mono text-[11px] uppercase tracking-[0.15em] text-slate-400" style={{ gridTemplateColumns: `2rem repeat(${n}, minmax(0, 1fr))` }}>
        <span />
        {Array.from({ length: n }, (_, col) => (
          <span key={`col-${col}`}>{col}</span>
        ))}
      </div>

      <div className="grid" style={{ gridTemplateColumns: `2rem repeat(${n}, minmax(0, 1fr))` }}>
        {Array.from({ length: n }, (_, row) => (
          <div key={`row-${row}`} className="contents">
            <div className="grid place-items-center mono text-[11px] uppercase tracking-[0.15em] text-slate-400">
              {row}
            </div>

            {Array.from({ length: n }, (_, col) => {
              const key = toKey(row, col)
              return (
                <Cell
                  key={key}
                  row={row}
                  col={col}
                  hasQueen={boardSnapshot[row] === col}
                  isCurrent={key === currentKey && ['try', 'reject', 'place'].includes(step?.action)}
                  isConflict={conflictSet.has(key)}
                  isSafe={safeKey === key}
                  isFocus={columnFocusSet.has(key) || diag1FocusSet.has(key) || diag2FocusSet.has(key)}
                  isSolution={isSolution && boardSnapshot[row] === col}
                  showRemoveGhost={removedKey === key && boardSnapshot[row] !== col}
                />
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Board
