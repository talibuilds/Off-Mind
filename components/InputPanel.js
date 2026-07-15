'use client';

import { useState, useEffect, useRef } from 'react';

export default function InputPanel({ onProcess, isModelLoading, isProcessing, isDone }) {
  const [text, setText] = useState('');

  const handleProcess = () => {
    if (text.trim().length > 0) {
      onProcess(text);
    }
  };

  const isDisabled = isModelLoading || isProcessing || isDone || text.trim().length === 0;

  // Determine button state
  let btnLabel = 'Process';
  let btnIcon = '→';
  let btnClass = 'btn-primary';

  if (isModelLoading) {
    btnLabel = 'Loading Model';
    btnIcon = '◌';
  } else if (isProcessing) {
    btnLabel = 'Processing';
    btnIcon = '';
    btnClass = 'btn-primary btn-processing';
  } else if (isDone) {
    btnLabel = 'Done';
    btnIcon = '✓';
    btnClass = 'btn-primary btn-done';
  }

  return (
    <div className="card col-input-card" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div className="card-header">
        <span className="card-label">Input</span>
        <span style={{ fontSize: '0.6875rem', color: 'var(--white-20)', fontFamily: 'var(--font-mono)' }}>
          {text.length.toLocaleString()} chars
        </span>
      </div>

      <div className="textarea-wrap" style={{ flex: 1 }}>
        <textarea
          id="input-textarea"
          className="textarea"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your notes, article, or transcript here..."
          disabled={isProcessing}
        />
      </div>

      <div className="action-bar">
        <span className="action-hint">AI processes entirely on your device</span>
        <button
          id="process-button"
          className={btnClass}
          onClick={handleProcess}
          disabled={isDisabled}
        >
          {isProcessing && <span className="btn-spinner" />}
          {btnIcon && <span className="btn-icon">{btnIcon}</span>}
          <span>{btnLabel}</span>
        </button>
      </div>
    </div>
  );
}
