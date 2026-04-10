import { useState, useRef } from 'react'
import { downloadResultCard } from '../utils/downloadPng.js'

export default function ResultScreen({ quiz, result, onRetake, onNewQuiz }) {
  const [userName, setUserName] = useState('')
  const [downloading, setDownloading] = useState(false)
  const inputRef = useRef(null)

  async function handleDownload() {
    setDownloading(true)
    try {
      await downloadResultCard({
        userName: userName.trim(),
        resultName: result.name,
        resultTagline: result.tagline,
        quizTitle: quiz.title,
        resultColor: result.color,
        imageUrl: result.imageUrl,
      })
    } finally {
      setDownloading(false)
    }
  }

  // Render result image or colored placeholder
  const hasImage = !!result.imageUrl
  const placeholderStyle = {
    background: result.color,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '4rem',
  }

  return (
    <div className="result-screen">
      {/* Quiz identity */}
      <div className="quiz-identity">
        <span className="quiz-emoji">{quiz.emoji}</span>
        <h2 className="quiz-title">{quiz.title}</h2>
      </div>

      {/* Result card */}
      <div className="result-card" style={{ '--result-color': result.color }}>
        {/* Image */}
        <div className="result-image-wrap">
          {hasImage ? (
            <img
              src={result.imageUrl}
              alt={result.name}
              className="result-image"
            />
          ) : (
            <div className="result-image result-image--placeholder" style={placeholderStyle}>
              ✨
            </div>
          )}
        </div>

        {/* Name reveal */}
        <div className="result-reveal">
          <p className="result-label">You are…</p>
          <h1 className="result-name" style={{ color: result.color }}>
            {result.name}
          </h1>
          <p className="result-tagline">"{result.tagline}"</p>
        </div>

        {/* Divider */}
        <div className="result-divider" style={{ background: result.color }} />

        {/* Collectible download section */}
        <div className="collect-section">
          <p className="collect-label">Add this to your collection ✨</p>
          <p className="collect-sub">Enter your name and download your card.</p>

          <div className="name-input-row">
            <input
              ref={inputRef}
              type="text"
              className="name-input"
              placeholder="Your name"
              maxLength={30}
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              style={{ '--focus-color': result.color }}
              onKeyDown={(e) => e.key === 'Enter' && handleDownload()}
            />
            <button
              className="download-btn"
              style={{ background: result.color }}
              onClick={handleDownload}
              disabled={downloading}
            >
              {downloading ? 'Generating…' : '⬇ Download PNG'}
            </button>
          </div>

          {/* Preview hint */}
          <div className="card-preview" style={{ borderColor: result.color }}>
            <div className="card-preview__inner" style={{ background: `${result.color}18` }}>
              <div className="card-preview__image" style={{ background: result.color }}>
                {hasImage ? (
                  <img src={result.imageUrl} alt="" />
                ) : (
                  <span>✨</span>
                )}
              </div>
              <div className="card-preview__text">
                <p className="card-preview__name-label">
                  {userName || 'Your name'} is…
                </p>
                <p className="card-preview__result" style={{ color: result.color }}>
                  {result.name}
                </p>
                <p className="card-preview__brand">QuizDrop</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="result-actions">
        <button className="action-btn action-btn--ghost" onClick={onRetake}>
          🔄 Retake this quiz
        </button>
        <button className="action-btn action-btn--ghost" onClick={onNewQuiz}>
          ✨ Try a new quiz
        </button>
      </div>
    </div>
  )
}
