'use client';

import { useState } from 'react';

export default function FlashcardsCard({ flashcards }) {
  const [flippedCards, setFlippedCards] = useState({});

  const toggleFlip = (index) => {
    setFlippedCards((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  if (!flashcards || flashcards.length === 0) {
    return (
      <div className="card fade-in fade-in-3" id="flashcards-card-empty">
        <div className="card-header">
          <span className="card-label">Flashcards</span>
        </div>
        <div className="empty">
          <div className="empty-icon">◇</div>
          <p className="empty-title">No flashcards yet</p>
          <p className="empty-desc">
            Auto-generated from the AI summary
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="card card-active fade-in fade-in-3" id="flashcards-card">
      <div className="card-header">
        <span className="card-label">Flashcards</span>
        <span style={{ fontSize: '0.6875rem', color: 'var(--white-20)', fontFamily: 'var(--font-mono)' }}>
          {flashcards.length} cards
        </span>
      </div>
      <div className="flashcards-list">
        {flashcards.map((card, index) => (
          <div
            key={index}
            className={`flashcard ${flippedCards[index] ? 'flipped' : ''}`}
            onClick={() => toggleFlip(index)}
            id={`flashcard-${index}`}
          >
            <div className="flashcard-inner">
              {/* Front face — relative, sets the height */}
              <div className="flashcard-face flashcard-front">
                <span className="flashcard-type">Question {index + 1}</span>
                <p className="flashcard-q">{card.question}</p>
                <p className="flashcard-tap">Click to reveal →</p>
              </div>
              {/* Back face — absolute, overlays front */}
              <div className="flashcard-face flashcard-back">
                <span className="flashcard-type">Answer</span>
                <p className="flashcard-a">{card.answer}</p>
                <p className="flashcard-tap">Click to flip back</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
