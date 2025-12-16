'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [RemoteButton, setRemoteButton] = useState<any>(null);
  const [RemoteCounter, setRemoteCounter] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRemoteComponents = async () => {
      try {
        // @ts-ignore
        const remote = await window.remote;
        
        const ButtonModule = await remote.get('./Button');
        const ButtonComponent = ButtonModule().default;
        setRemoteButton(() => ButtonComponent);

        const CounterModule = await remote.get('./Counter');
        const CounterComponent = CounterModule().default;
        setRemoteCounter(() => CounterComponent);
        
        setLoading(false);
      } catch (err: any) {
        console.error('Failed to load remote components:', err);
        setError(err.message || 'Failed to load remote components');
        setLoading(false);
      }
    };

    loadRemoteComponents();
  }, []);

  return (
    <main style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Host App - Next.js 16 with Raw Module Federation</h1>
      <p>Testing Webpack Module Federation directly (no wrapper library)</p>
      
      <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
        <h2>Remote Components:</h2>
        
        {loading && (
          <div style={{ padding: '20px', color: '#666' }}>
            Loading remote components...
          </div>
        )}

        {error && (
          <div style={{ padding: '20px', backgroundColor: '#fee', color: '#c00', borderRadius: '8px' }}>
            <strong>Error:</strong> {error}
            <br />
            <small>Check browser console for details</small>
          </div>
        )}

        {!loading && !error && (
          <>
            <div style={{ marginTop: '20px' }}>
              <h3>Remote Button Component:</h3>
              {RemoteButton && <RemoteButton />}
            </div>

            <div style={{ marginTop: '30px' }}>
              <h3>Remote Counter Component:</h3>
              {RemoteCounter && <RemoteCounter />}
            </div>
          </>
        )}
      </div>

      <div style={{ marginTop: '30px', padding: '15px', backgroundColor: '#fff3cd', borderRadius: '8px' }}>
        <h3>What This Tests:</h3>
        <ol>
          <li>✅ Next.js 16 installation works</li>
          <li>❓ Raw Webpack Module Federation compatibility</li>
          <li>❓ App Router support for dynamic imports</li>
          <li>❓ Runtime federation loading</li>
        </ol>
        <p style={{ marginTop: '10px', fontSize: '14px', color: '#856404' }}>
          <strong>Expected Result:</strong> Likely to fail or have issues since Next.js 16 
          may have changed webpack configuration or moved to Turbopack.
        </p>
      </div>
    </main>
  );
}