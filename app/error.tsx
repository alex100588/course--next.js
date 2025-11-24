'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('App error:', error);
  }, [error]);

  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h2>Ceva nu a mers bine 😕</h2>
      <p>{error.message}</p>

      {error.digest && (
        <p style={{ opacity: 0.7 }}>Cod eroare: {error.digest}</p>
      )}

      <button
        onClick={() => reset()}
        style={{
          marginTop: '1rem',
          padding: '0.6rem 1.2rem',
          borderRadius: '8px',
          background: '#000',
          color: '#fff',
        }}
      >
        Încearcă din nou
      </button>
    </div>
  );
}
