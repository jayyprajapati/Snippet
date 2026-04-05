const REASONS = {
  COLUMN: 'Column already occupied',
  DIAG1: 'Diagonal conflict (\\)',
  DIAG2: 'Diagonal conflict (/)',
}

export const PSEUDOCODE_LINES = [
  { number: 1, text: 'function solve(row):' },
  { number: 2, text: '  if row == n: yield solution and return' },
  { number: 3, text: '  for col in range(n):' },
  { number: 4, text: '    yield try(row, col)' },
  { number: 5, text: '    if col in cols: yield reject("Column already occupied")' },
  { number: 6, text: '    elif (row-col) in diag1 or (row+col) in diag2: yield reject(diagonal)' },
  { number: 7, text: '    else: place queen, recurse(row + 1)' },
  { number: 8, text: '    remove queen and backtrack' },
]

const getColumnCells = (n, col) => {
  const cells = []
  for (let row = 0; row < n; row += 1) {
    cells.push([row, col])
  }
  return cells
}

const getDiag1Cells = (n, row, col) => {
  const cells = []
  const delta = row - col
  for (let r = 0; r < n; r += 1) {
    const c = r - delta
    if (c >= 0 && c < n) {
      cells.push([r, c])
    }
  }
  return cells
}

const getDiag2Cells = (n, row, col) => {
  const cells = []
  const sum = row + col
  for (let r = 0; r < n; r += 1) {
    const c = sum - r
    if (c >= 0 && c < n) {
      cells.push([r, c])
    }
  }
  return cells
}

const sortedValues = (set) => Array.from(set).sort((a, b) => a - b)

const getConflict = (board, row, col) => {
  for (let previousRow = 0; previousRow < row; previousRow += 1) {
    const previousCol = board[previousRow]
    if (previousCol < 0) {
      continue
    }

    if (previousCol === col) {
      return { type: 'column', row: previousRow, col: previousCol }
    }

    if (previousRow - previousCol === row - col) {
      return { type: 'diag1', row: previousRow, col: previousCol }
    }

    if (previousRow + previousCol === row + col) {
      return { type: 'diag2', row: previousRow, col: previousCol }
    }
  }

  return null
}

const getReason = (type) => {
  if (type === 'column') {
    return REASONS.COLUMN
  }

  if (type === 'diag1') {
    return REASONS.DIAG1
  }

  return REASONS.DIAG2
}

const getCodeLineForReject = (type) => (type === 'column' ? 5 : 6)

const createFocus = (n, row, col) => ({
  column: getColumnCells(n, col),
  diag1: getDiag1Cells(n, row, col),
  diag2: getDiag2Cells(n, row, col),
})

const createFocusByConflictType = (n, row, col, type) => {
  if (type === 'column') {
    return {
      column: getColumnCells(n, col),
      diag1: [],
      diag2: [],
    }
  }

  if (type === 'diag1') {
    return {
      column: [],
      diag1: getDiag1Cells(n, row, col),
      diag2: [],
    }
  }

  return {
    column: [],
    diag1: [],
    diag2: getDiag2Cells(n, row, col),
  }
}

export const createInitialStep = (n) => ({
  id: 0,
  n,
  row: 0,
  col: 0,
  action: 'idle',
  reason: 'Ready',
  codeLine: 1,
  boardSnapshot: Array(n).fill(-1),
  cols: [],
  diag1: [],
  diag2: [],
  conflictCells: [],
  safeCell: null,
  focus: {
    column: [],
    diag1: [],
    diag2: [],
  },
  solutionIndex: 0,
})

export function* createNQueensStepGenerator(n) {
  const board = Array(n).fill(-1)
  const cols = new Set()
  const diag1 = new Set()
  const diag2 = new Set()

  let id = 0
  let solutionIndex = 0

  const snapshot = ({
    row,
    col,
    action,
    reason,
    codeLine,
    conflictCells = [],
    safeCell = null,
    focus,
  }) => ({
    id: ++id,
    n,
    row,
    col,
    action,
    reason,
    codeLine,
    boardSnapshot: [...board],
    cols: sortedValues(cols),
    diag1: sortedValues(diag1),
    diag2: sortedValues(diag2),
    conflictCells,
    safeCell,
    focus,
    solutionIndex,
  })

  function* solve(row) {
    if (row === n) {
      solutionIndex += 1
      yield snapshot({
        row,
        col: -1,
        action: 'solution',
        reason: 'Solution Found',
        codeLine: 2,
        focus: { column: [], diag1: [], diag2: [] },
      })
      return
    }

    for (let col = 0; col < n; col += 1) {
      yield snapshot({
        row,
        col,
        action: 'try',
        reason: 'Checking safety',
        codeLine: 4,
        focus: createFocus(n, row, col),
      })

      const conflict = getConflict(board, row, col)
      if (conflict) {
        yield snapshot({
          row,
          col,
          action: 'reject',
          reason: getReason(conflict.type),
          codeLine: getCodeLineForReject(conflict.type),
          conflictCells: [
            [row, col],
            [conflict.row, conflict.col],
          ],
          focus: createFocusByConflictType(n, row, col, conflict.type),
        })
        continue
      }

      board[row] = col
      cols.add(col)
      diag1.add(row - col)
      diag2.add(row + col)

      yield snapshot({
        row,
        col,
        action: 'place',
        reason: 'Safe placement',
        codeLine: 7,
        safeCell: [row, col],
        focus: createFocus(n, row, col),
      })

      yield* solve(row + 1)

      board[row] = -1
      cols.delete(col)
      diag1.delete(row - col)
      diag2.delete(row + col)

      yield snapshot({
        row,
        col,
        action: 'remove',
        reason: `Backtracking from (${row}, ${col})`,
        codeLine: 8,
        focus: { column: [], diag1: [], diag2: [] },
      })
    }
  }

  yield* solve(0)
}
