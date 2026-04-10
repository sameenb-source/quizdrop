import { useState } from 'react'
import ProgressBar from './ProgressBar.jsx'

// 7 warm tints cycling per question — cream to blush to pale green etc.
const CARD_TINTS = [
  '#FDF3DC', // warm parchment (default)
  '#FDE8D0', // pale peach
  '#F0EAD6', // antique linen
  '#E8F0E8', // mint cream
  '#EDE8F5', // lavender mist
  '#FAF0E6', // linen
  '#F5EBD8', // sand
]

export default function QuizScreen({ quiz, questionIndex, onAnswer }) {
  const [selected, setSelected] = useState(null)
  const question = quiz.questions[questionIndex]

  function handleSelect(resultId) {
    if (selected) return // prevent double-click
    setSelected(resultId)
    // Short delay so the user sees the selection highlight before transition
    setTimeout(() => {
      setSelected(null)
      onAnswer(resultId)
    }, 320)
  }

  return (
    <div className="quiz-screen">
      {/* Quiz identity */}
      <div className="quiz-identity">
        <span className="quiz-emoji">{quiz.emoji}</span>
        <h2 className="quiz-title">{quiz.title}</h2>
      </div>

      {/* Progress */}
      <ProgressBar
        current={questionIndex + 1}
        total={quiz.questions.length}
        color={quiz.themeColor}
      />

      {/* Question card */}
      <div className="question-card" style={{ background: CARD_TINTS[questionIndex % CARD_TINTS.length] }}>
        <p className="question-text">{question.text}</p>

        <div className="options-grid">
          {question.options.map((opt, i) => (
            <button
              key={i}
              className={`option-btn ${selected === opt.resultId ? 'option-btn--selected' : ''}`}
              style={{
                '--option-accent': quiz.themeColor,
              }}
              onClick={() => handleSelect(opt.resultId)}
              disabled={!!selected}
            >
              <span className="option-letter">
                {String.fromCharCode(65 + i)}
              </span>
              <span className="option-text">{opt.text}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
