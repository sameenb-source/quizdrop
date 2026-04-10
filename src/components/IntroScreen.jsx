export default function IntroScreen({ quiz, onStart }) {
  return (
    <div className="intro-screen">
      <div className="intro-card">
        <span className="intro-emoji">{quiz.emoji}</span>
        <h1 className="intro-title">{quiz.title}</h1>
        <p className="intro-teaser">7 questions. One very accurate verdict.</p>
        <button
          className="intro-start-btn"
          style={{ '--intro-accent': quiz.themeColor }}
          onClick={onStart}
        >
          Let's go →
        </button>
      </div>
    </div>
  )
}
