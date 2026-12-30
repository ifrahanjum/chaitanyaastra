'use client';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          background: '#000000',
          color: '#ffffff',
          fontFamily: 'ui-sans-serif, system-ui, sans-serif',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
          margin: 0,
        }}
      >
        <div
          style={{
            maxWidth: '520px',
            width: '100%',
            textAlign: 'center',
            border: '1px solid #ffffff',
            borderRadius: 0,
            padding: '40px 32px',
          }}
          role="alert"
        >
          <h1
            style={{
              fontSize: '28px',
              fontWeight: 900,
              letterSpacing: '0.12em',
              marginBottom: '12px',
              textTransform: 'uppercase',
            }}
          >
            System Unavailable
          </h1>
          <p style={{ color: '#ffffff', marginBottom: '28px', lineHeight: 1.6, fontSize: '15px' }}>
            A critical application error occurred. Please try reloading the page.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              background: '#ffffff',
              color: '#000000',
              border: '2px solid #ffffff',
              borderRadius: 0,
              padding: '14px 36px',
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            Reload
          </button>
        </div>
      </body>
    </html>
  );
}
