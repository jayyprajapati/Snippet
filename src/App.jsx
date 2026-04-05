import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Board from './components/Board.jsx'
import CodeViewer from './components/CodeViewer.jsx'
import Controls from './components/Controls.jsx'
import StatePanel from './components/StatePanel.jsx'
import {
  createInitialStep,
  createNQueensStepGenerator,
} from './engine/nQueensSteps.js'

const DEFAULT_N = 4
const DEFAULT_SPEED = 55

const speedToDelay = (speed) => {
  const min = 55
  const max = 1000
  return Math.round(max - (speed / 100) * (max - min))
}

const describeStep = (step) => {
  if (!step || step.action === 'idle') {
    return 'Press Start to watch the algorithm explore choices.'
  }

  if (step.action === 'solution') {
    return `Solution Found (#${step.solutionIndex}). The visualizer is paused so you can inspect the board.`
  }

  const point = `(${step.row}, ${step.col})`

  if (step.action === 'try') {
    return `Evaluating ${point}: checking column and diagonals.`
  }

  if (step.action === 'place') {
    return `Safe placement at ${point}. Recursing into row ${step.row + 1}.`
  }

  if (step.action === 'reject') {
    return `${step.reason} at ${point}.`
  }

  if (step.action === 'remove') {
    return `Backtracking from (${step.row}, ${step.col}).`
  }

  return 'Running...'
}

const actionBadgeClasses = {
  idle: 'border-slate-500/70 bg-slate-900/70 text-slate-200',
  try: 'border-sky-400/70 bg-sky-500/15 text-sky-200',
  place: 'border-emerald-400/70 bg-emerald-500/15 text-emerald-200',
  reject: 'border-rose-400/70 bg-rose-500/15 text-rose-200',
  remove: 'border-amber-400/70 bg-amber-500/15 text-amber-200',
  solution: 'border-emerald-300 bg-emerald-500/20 text-emerald-100',
}

function App() {
  const [n, setN] = useState(DEFAULT_N)
  const [speed, setSpeed] = useState(DEFAULT_SPEED)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isFinished, setIsFinished] = useState(false)
  const [isPausedForSolution, setIsPausedForSolution] = useState(false)
  const [solutionsFound, setSolutionsFound] = useState(0)
  const [currentStep, setCurrentStep] = useState(createInitialStep(DEFAULT_N))
  const [lastRemoved, setLastRemoved] = useState(null)

  const generatorRef = useRef(createNQueensStepGenerator(DEFAULT_N))
  const stepQueueRef = useRef([])
  const timerRef = useRef(null)
  const removalTimerRef = useRef(null)
  const steppingRef = useRef(false)

  const resetEngine = useCallback((size) => {
    clearTimeout(timerRef.current)
    clearTimeout(removalTimerRef.current)

    generatorRef.current = createNQueensStepGenerator(size)
    stepQueueRef.current = []

    setCurrentStep(createInitialStep(size))
    setLastRemoved(null)
    setSolutionsFound(0)
    setIsFinished(false)
    setIsPausedForSolution(false)
    setIsPlaying(false)
  }, [])

  const fillQueue = useCallback((targetSize) => {
    if (!generatorRef.current) {
      return
    }

    while (stepQueueRef.current.length < targetSize) {
      const result = generatorRef.current.next()
      if (result.done) {
        break
      }
      stepQueueRef.current.push(result.value)
    }
  }, [])

  const applyStep = useCallback((step) => {
    setCurrentStep(step)

    if (step.action === 'solution') {
      setSolutionsFound(step.solutionIndex)
      setIsPausedForSolution(true)
      setIsPlaying(false)
    } else {
      setIsPausedForSolution(false)
    }

    if (step.action === 'remove') {
      setLastRemoved({ row: step.row, col: step.col, id: step.id })
      clearTimeout(removalTimerRef.current)
      removalTimerRef.current = setTimeout(() => {
        setLastRemoved(null)
      }, 380)
    }
  }, [])

  const advanceStep = useCallback(() => {
    if (steppingRef.current) {
      return false
    }

    steppingRef.current = true

    fillQueue(8)
    const nextStep = stepQueueRef.current.shift()

    if (!nextStep) {
      setIsFinished(true)
      setIsPlaying(false)
      setIsPausedForSolution(false)
      steppingRef.current = false
      return false
    }

    setIsFinished(false)
    applyStep(nextStep)

    steppingRef.current = false
    return true
  }, [applyStep, fillQueue])

  useEffect(() => {
    if (!isPlaying || isFinished || isPausedForSolution) {
      return undefined
    }

    const delay = speedToDelay(speed)
    timerRef.current = setTimeout(() => {
      advanceStep()
    }, delay)

    return () => {
      clearTimeout(timerRef.current)
    }
  }, [advanceStep, currentStep.id, isFinished, isPausedForSolution, isPlaying, speed])

  useEffect(() => {
    return () => {
      clearTimeout(timerRef.current)
      clearTimeout(removalTimerRef.current)
    }
  }, [])

  const onStart = () => {
    resetEngine(n)
    setIsPlaying(true)
  }

  const onChangeN = (nextN) => {
    setN(nextN)
    resetEngine(nextN)
  }

  const onPause = () => {
    setIsPlaying(false)
  }

  const onResume = () => {
    if (isFinished) {
      return
    }
    setIsPausedForSolution(false)
    setIsPlaying(true)
  }

  const onReset = () => {
    resetEngine(n)
  }

  const onStepForward = () => {
    if (isFinished) {
      return
    }
    setIsPlaying(false)
    setIsPausedForSolution(false)
    advanceStep()
  }

  const statusText = useMemo(() => describeStep(currentStep), [currentStep])
  const speedDelay = useMemo(() => speedToDelay(speed), [speed])
  const badgeClass = actionBadgeClasses[currentStep.action] ?? actionBadgeClasses.idle

  return (
    <main className="relative min-h-screen overflow-hidden text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(63,182,255,0.18),transparent_33%),radial-gradient(circle_at_80%_80%,rgba(42,191,136,0.15),transparent_34%)]" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-6 md:px-7 lg:py-8">
        <header className="panel space-y-3">
          <p className="panel-title">Backtracking Visual Lab</p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-100 md:text-4xl">
            N-Queens Visualizer
          </h1>
          <p className="max-w-3xl text-sm text-slate-300 md:text-base">
            Watch every decision the algorithm makes, understand why positions are rejected,
            and observe exactly how recursion unwinds during backtracking.
          </p>
          <p className="mono text-xs text-slate-400">
            Coordinates and set values use 0-based indexing.
          </p>
        </header>

        <Controls
          n={n}
          speed={speed}
          delayMs={speedDelay}
          isPlaying={isPlaying}
          isFinished={isFinished}
          isPausedForSolution={isPausedForSolution}
          onChangeN={onChangeN}
          onChangeSpeed={setSpeed}
          onStart={onStart}
          onPause={onPause}
          onResume={onResume}
          onReset={onReset}
          onStepForward={onStepForward}
          onContinueToNext={onResume}
        />

        <section className="grid gap-5 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,0.95fr)]">
          <div className="space-y-5">
            <article className="panel">
              <div className="mb-3 flex items-center justify-between gap-2">
                <h2 className="panel-title">Chessboard</h2>
                <span className={`mono rounded-full border px-2.5 py-1 text-xs font-medium uppercase ${badgeClass}`}>
                  {currentStep.action}
                </span>
              </div>
              <Board n={n} step={currentStep} lastRemoved={lastRemoved} />
            </article>

            <article className="panel space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="panel-title">Execution Feed</h2>
                <span className="mono text-xs text-slate-300">Solutions: {solutionsFound}</span>
              </div>

              <p className="rounded-xl border border-slate-600/40 bg-slate-900/70 px-3 py-3 text-sm leading-relaxed text-slate-100 md:text-base">
                {statusText}
              </p>

              {isPausedForSolution ? (
                <p className="mono rounded-xl border border-emerald-400/50 bg-emerald-500/12 px-3 py-2 text-xs text-emerald-100 md:text-sm">
                  Auto-pause is active after a solution. Click Resume or Next Solution to continue search.
                </p>
              ) : null}

              {isFinished ? (
                <p className="mono rounded-xl border border-sky-400/50 bg-sky-500/12 px-3 py-2 text-xs text-sky-100 md:text-sm">
                  Search complete. All solutions for N={n} have been explored.
                </p>
              ) : null}
            </article>
          </div>

          <div className="space-y-5">
            <StatePanel
              n={n}
              currentStep={currentStep}
              isPlaying={isPlaying}
              isFinished={isFinished}
              isPausedForSolution={isPausedForSolution}
              solutionsFound={solutionsFound}
            />
            <CodeViewer activeLine={currentStep.codeLine} />
          </div>
        </section>

        <footer className="mono text-center text-xs text-slate-400">
          Green = safe placement, Red = conflict, Blue = active focus.
        </footer>
      </div>
    </main>
  )
}

export default App
