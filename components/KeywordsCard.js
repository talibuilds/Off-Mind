'use client';

export default function KeywordsCard({ keywords }) {
  if (!keywords || keywords.length === 0) {
    return (
      <div className="card fade-in fade-in-2" id="keywords-card-empty">
        <div className="card-header">
          <span className="card-label">Keywords</span>
        </div>
        <div className="empty">
          <div className="empty-icon">⊘</div>
          <p className="empty-title">No keywords yet</p>
          <p className="empty-desc">
            Extracted via term-frequency analysis
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="card card-active fade-in fade-in-2" id="keywords-card">
      <div className="card-header">
        <span className="card-label">Keywords</span>
        <span style={{ fontSize: '0.6875rem', color: 'var(--white-20)', fontFamily: 'var(--font-mono)' }}>
          {keywords.length} found
        </span>
      </div>
      <div className="keywords-wrap">
        {keywords.map((keyword, index) => (
          <span key={index} className="keyword">
            {keyword}
          </span>
        ))}
      </div>
    </div>
  );
}
