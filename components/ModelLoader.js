'use client';

export default function ModelLoader({ status, progress, errorMessage }) {
  if (status === 'idle') {
    return (
      <div className="badge" id="model-status-idle">
        <span className="badge-dot badge-dot-loading" />
        <span>Model loads on first use</span>
      </div>
    );
  }

  if (status === 'loading') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.375rem' }}>
        <div className="badge" id="model-status-loading">
          <span className="badge-dot badge-dot-loading" />
          <span>Downloading model…</span>
        </div>
        {progress > 0 && (
          <div className="progress-wrap">
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>
            <p className="progress-label">{Math.round(progress)}%</p>
          </div>
        )}
      </div>
    );
  }

  if (status === 'ready') {
    return (
      <div className="badge badge-ready" id="model-status-ready">
        <span className="badge-dot badge-dot-pulse" />
        <span>Model cached — 100% on-device</span>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="badge badge-error" id="model-status-error">
        <span style={{ fontSize: '0.625rem' }}>✕</span>
        <span>{errorMessage || 'Model load failed'}</span>
      </div>
    );
  }

  return null;
}
