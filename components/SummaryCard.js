'use client';

export default function SummaryCard({ summaryBullets }) {
  if (!summaryBullets || summaryBullets.length === 0) {
    return (
      <div className="card fade-in fade-in-1" id="summary-card-empty">
        <div className="card-header">
          <span className="card-label">Summary</span>
        </div>
        <div className="empty">
          <div className="empty-icon">⎯</div>
          <p className="empty-title">No summary yet</p>
          <p className="empty-desc">
            Paste text and click Process to generate an AI summary on-device
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="card card-active fade-in fade-in-1" id="summary-card">
      <div className="card-header">
        <span className="card-label">Summary</span>
        <span style={{ fontSize: '0.6875rem', color: 'var(--white-20)', fontFamily: 'var(--font-mono)' }}>
          AI Generated · {summaryBullets.length} points
        </span>
      </div>
      <div className="summary-block">
        <ul className="summary-list">
          {summaryBullets.map((bullet, idx) => (
            <li key={idx}>{bullet}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
