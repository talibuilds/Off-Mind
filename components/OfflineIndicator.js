'use client';

import { useState, useEffect, useRef } from 'react';

export default function OfflineIndicator({ modelReady }) {
  const [networkCount, setNetworkCount] = useState(0);
  const countRef = useRef(0);
  const interceptedRef = useRef(false);

  useEffect(() => {
    if (!modelReady || interceptedRef.current) return;
    interceptedRef.current = true;

    const originalFetch = window.fetch;
    window.fetch = function (...args) {
      countRef.current += 1;
      setNetworkCount(countRef.current);
      return originalFetch.apply(this, args);
    };

    const originalOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function (...args) {
      countRef.current += 1;
      setNetworkCount(countRef.current);
      return originalOpen.apply(this, args);
    };

    return () => {
      window.fetch = originalFetch;
      XMLHttpRequest.prototype.open = originalOpen;
    };
  }, [modelReady]);

  if (!modelReady) return null;

  return (
    <div className="offline-strip" id="offline-indicator">
      <span className="offline-dot" />
      <span>Fully Offline</span>
      <span style={{ color: 'rgba(74, 222, 128, 0.4)' }}>·</span>
      <span>
        Requests: <span className="net-count">{networkCount}</span>
      </span>
    </div>
  );
}
