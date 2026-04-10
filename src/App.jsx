import { useState, useCallback } from 'react'
import { quizzes } from './data/quizzes.js'
import IntroScreen from './components/IntroScreen.jsx'
import QuizScreen from './components/QuizScreen.jsx'
import ResultScreen from './components/ResultScreen.jsx'

// Pick a random quiz, excluding any quiz id passed in
function pickRandomQuiz(excludeId = null) {
  const pool = excludeId ? quizzes.filter((q) => q.id !== excludeId) : quizzes
  return pool[Math.floor(Math.random() * pool.length)]
}

function tallyResult(quiz, answers) {
  const counts = {}
  answers.forEach((resultId) => {
    counts[resultId] = (counts[resultId] || 0) + 1
  })
  // Find the result with the highest count
  const topId = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0]
  return quiz.results.find((r) => r.id === topId)
}

export default function App() {
  const [quiz, setQuiz] = useState(() => pickRandomQuiz())
  const [screen, setScreen] = useState('intro') // 'intro' | 'quiz' | 'result'
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState([]) // array of resultIds chosen per question
  const [result, setResult] = useState(null)  // the winning result object

  const handleStart = useCallback(() => {
    setScreen('quiz')
  }, [])

  const handleAnswer = useCallback(
    (resultId) => {
      const newAnswers = [...answers, resultId]
      if (newAnswers.length === quiz.questions.length) {
        setAnswers(newAnswers)
        setResult(tallyResult(quiz, newAnswers))
        setScreen('result')
      } else {
        setAnswers(newAnswers)
        setQuestionIndex(questionIndex + 1)
      }
    },
    [answers, quiz, questionIndex]
  )

  const handleRefresh = useCallback(() => {
    const next = pickRandomQuiz(quiz.id)
    setQuiz(next)
    setQuestionIndex(0)
    setAnswers([])
    setResult(null)
    setScreen('intro')
  }, [quiz.id])

  const handleRetake = useCallback(() => {
    setQuestionIndex(0)
    setAnswers([])
    setResult(null)
    setScreen('quiz')
  }, [])

  return (
    <div className="app-shell">
      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <header className="site-header">
        <div className="site-header__inner">
          <span className="site-logo">QuizDrop</span>
          <button className="refresh-btn" onClick={handleRefresh} title="Load a new quiz">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
              <path d="M21 3v5h-5" />
              <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
              <path d="M8 16H3v5" />
            </svg>
            New quiz
          </button>
        </div>
      </header>

      {/* ── Main content ───────────────────────────────────────────────────── */}
      <main className="main-content">
        {screen === 'intro' && (
          <IntroScreen quiz={quiz} onStart={handleStart} />
        )}
        {screen === 'quiz' && (
          <QuizScreen
            quiz={quiz}
            questionIndex={questionIndex}
            onAnswer={handleAnswer}
          />
        )}
        {screen === 'result' && (
          <ResultScreen
            quiz={quiz}
            result={result}
            onRetake={handleRetake}
            onNewQuiz={handleRefresh}
          />
        )}
      </main>

      {/* ── Footer ─────────────────────────────────────────────────────────── */}
      <footer className="site-footer">
        <p>Made with ✨ — drop a new quiz with the button above</p>
      </footer>
    </div>
  )
}
