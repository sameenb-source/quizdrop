export default function ProgressBar({ current, total, color }) {
  const pct = Math.round(((current) / total) * 100)
  return (
    <div className="progress-bar">
      <div className="progress-bar__track">
        <div
          className="progress-bar__fill"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
      <span className="progress-bar__label">
        Question {current} of {total}
      </span>
    </div>
  )
}
