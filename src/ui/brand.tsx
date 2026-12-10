/**
 * MAX OUT -brändi.
 * Merkki: "Redline gauge" – 240° mittarikaari, jonka viimeinen sektori on punainen ja neula on punaisella.
 * Neulan kärjessä pallo. Wordmark: Barlow Condensed ExtraBold Italic.
 */

export function LogoMark({ size = 34, mono = false }: { size?: number; mono?: boolean }) {
  // Kaari: keskipiste (32,34), säde 22, alkaa 210° ja päättyy -30° (240° kaari)
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-label="Max Out" role="img">
      <defs>
        <linearGradient id="mo-red" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#ff2a2a" />
          <stop offset="1" stop-color="#ff8a3a" />
        </linearGradient>
      </defs>
      <path d="M12.95 45 A22 22 0 1 1 51.05 45" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" opacity={mono ? 1 : 0.95} />
      <path d="M48.8 20.5 A22 22 0 0 1 51.05 45" fill="none" stroke={mono ? 'currentColor' : 'url(#mo-red)'} stroke-width="6.5" stroke-linecap="round" />
      <path d="M32 34 L50.5 26" stroke={mono ? 'currentColor' : '#ff3d2e'} stroke-width="4.5" stroke-linecap="round" />
      <circle cx="32" cy="34" r="5" fill="currentColor" />
    </svg>
  );
}

export function Wordmark({ height = 20 }: { height?: number }) {
  return (
    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontStyle: 'italic', fontSize: `${height}px`, letterSpacing: '0.02em', lineHeight: 1, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
      Max<span style={{ color: 'var(--red)', marginLeft: '0.18em' }}>Out</span>
    </span>
  );
}

export function Logo({ size = 30 }: { size?: number }) {
  return (
    <span class="row" style={{ gap: '8px' }}>
      <LogoMark size={size} />
      <Wordmark height={size * 0.72} />
    </span>
  );
}
