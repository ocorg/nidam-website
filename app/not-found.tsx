import Link from 'next/link';

// Fallback for paths outside any language (rare: the middleware adds /fr). Kept minimal on purpose.
export default function RootNotFound() {
  return (
    <html lang="fr">
      <body style={{ fontFamily: 'system-ui, sans-serif', display: 'grid', placeItems: 'center', minHeight: '100vh', margin: 0, background: '#F7F9FB', color: '#153654' }}>
        <div style={{ textAlign: 'center', padding: 24 }}>
          <p style={{ fontWeight: 600, color: '#007F35' }}>404</p>
          <h1>Page introuvable</h1>
          <Link href="/fr" style={{ color: '#007F35', fontWeight: 600 }}>Retour à l’accueil</Link>
        </div>
      </body>
    </html>
  );
}
