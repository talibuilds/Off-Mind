'use client';

import { useState, useCallback, useEffect } from 'react';
import Image from 'next/image';
import InputPanel from '@/components/InputPanel';
import ModelLoader from '@/components/ModelLoader';
import SummaryCard from '@/components/SummaryCard';
import KeywordsCard from '@/components/KeywordsCard';
import FlashcardsCard from '@/components/FlashcardsCard';
import OfflineIndicator from '@/components/OfflineIndicator';
import { loadSummarizer, summarizeText } from '@/lib/summarize';
import { extractKeywords, generateFlashcards, formatSummaryBullets } from '@/lib/textUtils';

export default function Home() {
  const [modelStatus, setModelStatus] = useState('idle');
  const [modelProgress, setModelProgress] = useState(0);
  const [modelError, setModelError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [summaryBullets, setSummaryBullets] = useState([]);
  const [keywords, setKeywords] = useState([]);
  const [flashcards, setFlashcards] = useState([]);

  const handleProgress = useCallback((data) => {
    if (data.progress !== undefined) {
      setModelProgress(data.progress);
    }
  }, []);

  const handleProcess = useCallback(async (text) => {
    try {
      if (modelStatus !== 'ready') {
        setModelStatus('loading');
        setModelProgress(0);
        await loadSummarizer(handleProgress);
        setModelStatus('ready');
      }

      setIsProcessing(true);
      setIsDone(false);

      const extractedKeywords = extractKeywords(text);
      setKeywords(extractedKeywords);

      const generatedSummary = await summarizeText(text);
      const bullets = formatSummaryBullets(generatedSummary);
      setSummaryBullets(bullets);

      const generatedFlashcards = generateFlashcards(generatedSummary);
      setFlashcards(generatedFlashcards);
      
      setIsDone(true);
      // Optional: reset 'Done' state after a few seconds
      setTimeout(() => setIsDone(false), 3000);
    } catch (error) {
      console.error('Processing error:', error);
      setModelStatus('error');
      setModelError(error.message);
    } finally {
      setIsProcessing(false);
    }
  }, [modelStatus, handleProgress]);

  return (
    <div className="app">
      {/* ── Hero ── */}
      <section className="hero" style={{ paddingTop: '3rem' }}>
        <div className="hero-tag">
          <span className="hero-tag-dot" />
          On-Device AI · OSDHack 2026
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '-4rem', marginBottom: '-3.5rem', position: 'relative' }}>
          <Image src="/logo.png" alt="OffMind Logo" width={360} height={360} className="hero-logo-img" />
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.625rem', marginBottom: '1.5rem', position: 'relative', zIndex: 10 }}>
          <ModelLoader
            status={modelStatus}
            progress={modelProgress}
            errorMessage={modelError}
          />
          <OfflineIndicator modelReady={modelStatus === 'ready'} />
        </div>

        <h1>Process text without<br />the internet.</h1>
        <p>
          Paste notes, articles, or transcripts — get a <strong>summary</strong>,{' '}
          <strong>keywords</strong>, and <strong>flashcards</strong> instantly.
          Everything runs locally in your browser. <strong>Zero network calls.</strong>
        </p>
      </section>

      {/* ── Main Content ── */}
      <main className="main">
        <div className="col-input">
          <InputPanel
            onProcess={handleProcess}
            isModelLoading={modelStatus === 'loading'}
            isProcessing={isProcessing}
            isDone={isDone}
          />
        </div>

        <div className="col-output">
          {isProcessing ? (
            <div className="card" style={{ flex: 1 }}>
              <div className="processing">
                <div className="spinner" />
                <p className="processing-label">Processing on-device</p>
                <p className="processing-sub">
                  No network calls — AI running locally in your browser
                </p>
              </div>
            </div>
          ) : (
            <>
              <SummaryCard summaryBullets={summaryBullets} />
              <FlashcardsCard flashcards={flashcards} />
              <KeywordsCard keywords={keywords} />
            </>
          )}
        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="footer">
        <div className="footer-left">
          Built for{' '}
          <a href="https://osdhack.com" target="_blank" rel="noopener noreferrer">
            OSDHack 2026
          </a>{' '}
          · <a href="https://github.com/talibuilds" target="_blank" rel="noopener noreferrer">@talibuilds</a>
        </div>
        <div className="footer-right">
          <svg className="footer-lock" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 1a3.5 3.5 0 0 0-3.5 3.5V7H3.75A1.75 1.75 0 0 0 2 8.75v5.5c0 .966.784 1.75 1.75 1.75h8.5A1.75 1.75 0 0 0 14 14.25v-5.5A1.75 1.75 0 0 0 12.25 7H11.5V4.5A3.5 3.5 0 0 0 8 1zm2 6H6V4.5a2 2 0 1 1 4 0V7z"/>
          </svg>
          <span>Your data never leaves this device</span>
        </div>
      </footer>
    </div>
  );
}
