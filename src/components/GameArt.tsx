import React from 'react';

/**
 * Black & white vintage ink-style line-art illustrations for each game.
 * Pure SVG so they stay crisp at any size and match the neo-brutal cards.
 */

const stroke = { stroke: '#000', strokeWidth: 3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' };

const Mafia = () => (
  <g {...stroke}>
    {/* fedora */}
    <path d="M28 44 Q60 30 92 44 L88 34 Q60 22 32 34 Z" fill="#000" />
    <path d="M22 46 Q60 38 98 46" strokeWidth={4} />
    {/* head */}
    <path d="M40 46 Q40 78 60 80 Q80 78 80 46" />
    {/* eyes shadow */}
    <path d="M44 56 L56 58 M64 58 L76 56" strokeWidth={4} />
    {/* cigar */}
    <path d="M62 70 L82 76" strokeWidth={5} />
    <path d="M84 74 q4 -6 2 -12" strokeWidth={2} />
    {/* suit */}
    <path d="M22 118 L34 88 L60 82 L86 88 L98 118" />
    <path d="M52 84 L60 118 L68 84" fill="#000" />
    <path d="M44 86 L52 100 M76 86 L68 100" />
    {/* halftone */}
    <path d="M30 100 h6 M28 108 h8 M90 100 h-6 M92 108 h-8" strokeWidth={2} />
  </g>
);

const Sherlock = () => (
  <g {...stroke}>
    {/* deerstalker */}
    <path d="M30 50 Q60 26 90 50 L84 40 Q60 30 36 40 Z" fill="#000" />
    <path d="M26 52 L40 46 M94 52 L80 46" strokeWidth={4} />
    {/* head */}
    <path d="M40 50 Q38 80 60 82 Q82 80 80 50" />
    <path d="M46 60 L54 60 M66 60 L74 60" strokeWidth={4} />
    <path d="M56 74 Q60 78 64 74" />
    {/* pipe */}
    <path d="M64 76 L84 82 L88 92" strokeWidth={4} />
    <circle cx="90" cy="94" r="5" fill="#000" />
    {/* magnifier */}
    <circle cx="30" cy="96" r="14" strokeWidth={4} />
    <circle cx="30" cy="96" r="8" strokeWidth={2} />
    <path d="M40 106 L52 118" strokeWidth={6} />
    {/* collar */}
    <path d="M60 84 L60 118 M44 92 L60 84 L76 92" />
  </g>
);

const Cult = () => (
  <g {...stroke}>
    {/* hooded figure */}
    <path d="M60 24 Q34 40 30 118 L90 118 Q86 40 60 24 Z" />
    <path d="M60 24 Q44 44 46 64 Q60 56 74 64 Q76 44 60 24 Z" fill="#000" />
    <path d="M52 58 L56 58 M64 58 L68 58" stroke="#fff" strokeWidth={3} />
    {/* candle */}
    <rect x="18" y="86" width="8" height="26" fill="#000" />
    <path d="M22 86 q-4 -8 0 -14 q4 6 0 14" fill="#000" />
    <rect x="94" y="86" width="8" height="26" fill="#000" />
    <path d="M98 86 q-4 -8 0 -14 q4 6 0 14" fill="#000" />
    {/* symbol */}
    <circle cx="60" cy="96" r="10" />
    <path d="M60 86 L60 106 M50 96 L70 96 M53 89 L67 103 M67 89 L53 103" strokeWidth={2} />
  </g>
);

const Ludo = () => (
  <g {...stroke}>
    {/* dice */}
    <rect x="22" y="34" width="46" height="46" rx="8" strokeWidth={4} />
    <circle cx="34" cy="46" r="4" fill="#000" />
    <circle cx="56" cy="46" r="4" fill="#000" />
    <circle cx="45" cy="57" r="4" fill="#000" />
    <circle cx="34" cy="68" r="4" fill="#000" />
    <circle cx="56" cy="68" r="4" fill="#000" />
    {/* pawn */}
    <circle cx="86" cy="60" r="10" fill="#000" />
    <path d="M76 100 Q86 66 96 100 Z" fill="#000" />
    <rect x="70" y="100" width="32" height="10" rx="3" fill="#000" />
    {/* motion lines */}
    <path d="M14 26 L20 32 M30 20 L32 28 M10 42 L18 44" strokeWidth={2} />
    {/* board grid */}
    <path d="M20 118 h80 M30 118 v-8 M50 118 v-8 M70 118 v-8 M90 118 v-8" strokeWidth={2} />
  </g>
);

const GuessNumber = () => (
  <g {...stroke}>
    {/* head with question mark */}
    <path d="M42 50 Q40 84 60 86 Q80 84 78 50 Q78 30 60 30 Q42 30 42 50 Z" />
    <path d="M52 62 L56 62 M64 62 L68 62" strokeWidth={4} />
    <path d="M56 74 Q60 72 64 74" />
    <path d="M60 86 L60 118 M42 100 L60 88 L78 100" />
    {/* big ? */}
    <path d="M84 30 Q84 18 96 18 Q108 18 108 30 Q108 40 96 44 L96 52" strokeWidth={5} />
    <circle cx="96" cy="62" r="4" fill="#000" />
    {/* numbers */}
    <text x="12" y="46" fontFamily="Archivo Black, sans-serif" fontSize="22" fill="#000" stroke="none">7</text>
    <text x="16" y="80" fontFamily="Archivo Black, sans-serif" fontSize="16" fill="#000" stroke="none">42</text>
    <text x="90" y="104" fontFamily="Archivo Black, sans-serif" fontSize="18" fill="#000" stroke="none">13</text>
  </g>
);

const TeamExplain = () => (
  <g {...stroke}>
    {/* three heads */}
    <circle cx="30" cy="70" r="12" />
    <circle cx="60" cy="60" r="14" />
    <circle cx="90" cy="70" r="12" />
    <path d="M14 112 Q30 84 46 112 M40 112 Q60 78 80 112 M74 112 Q90 84 106 112" />
    {/* speech bubble */}
    <path d="M44 20 h32 a8 8 0 0 1 8 8 v10 a8 8 0 0 1 -8 8 h-14 l-8 8 v-8 h-10 a8 8 0 0 1 -8 -8 v-10 a8 8 0 0 1 8 -8 z" fill="#000" />
    <path d="M52 33 h16" stroke="#fff" strokeWidth={3} />
    {/* faces */}
    <path d="M26 68 h2 M32 68 h2 M56 58 h2 M62 58 h2 M86 68 h2 M92 68 h2" strokeWidth={4} />
  </g>
);

const Spy = () => (
  <g {...stroke}>
    {/* hat */}
    <path d="M26 46 Q60 34 94 46 L90 36 Q60 26 30 36 Z" fill="#000" />
    <path d="M20 48 Q60 40 100 48" strokeWidth={4} />
    {/* glasses */}
    <circle cx="48" cy="60" r="9" fill="#000" />
    <circle cx="72" cy="60" r="9" fill="#000" />
    <path d="M57 60 h6" strokeWidth={3} />
    {/* head */}
    <path d="M40 48 Q38 80 60 82 Q82 80 80 48" />
    {/* collar up */}
    <path d="M26 118 L34 82 L60 90 L86 82 L94 118" />
    <path d="M34 82 L60 74 L86 82" />
    {/* newspaper */}
    <path d="M14 96 h28 v20 h-28 z" fill="#fff" />
    <path d="M18 102 h20 M18 108 h14" strokeWidth={2} />
  </g>
);

const Charades = () => (
  <g {...stroke}>
    {/* figure with arms up */}
    <circle cx="60" cy="36" r="12" />
    <path d="M60 48 L60 90" strokeWidth={4} />
    <path d="M60 58 L30 30 M60 58 L90 30" strokeWidth={4} />
    <path d="M60 90 L40 118 M60 90 L80 118" strokeWidth={4} />
    {/* hands */}
    <circle cx="28" cy="28" r="5" fill="#000" />
    <circle cx="92" cy="28" r="5" fill="#000" />
    {/* mask */}
    <path d="M52 34 h16" strokeWidth={5} />
    {/* stars */}
    <path d="M18 60 l3 6 6 1 -4 4 1 6 -6 -3 -6 3 1 -6 -4 -4 6 -1 z" fill="#000" />
    <path d="M98 66 l3 6 6 1 -4 4 1 6 -6 -3 -6 3 1 -6 -4 -4 6 -1 z" fill="#000" />
  </g>
);

const TruthOrDare = () => (
  <g {...stroke}>
    {/* bottle */}
    <g transform="rotate(-30 60 70)">
      <rect x="50" y="26" width="20" height="16" rx="3" fill="#000" />
      <path d="M46 42 h28 l4 14 v52 a6 6 0 0 1 -6 6 h-24 a6 6 0 0 1 -6 -6 v-52 z" />
      <rect x="50" y="70" width="20" height="22" fill="#000" />
    </g>
    {/* circle of dots */}
    <circle cx="60" cy="70" r="48" strokeDasharray="4 8" strokeWidth={3} />
    {/* fire */}
    <path d="M100 100 q-8 -10 0 -18 q2 8 6 10 q2 -8 0 -14 q10 8 4 22 z" fill="#000" />
    {/* speech */}
    <path d="M10 30 h18 a4 4 0 0 1 4 4 v8 a4 4 0 0 1 -4 4 h-6 l-4 4 v-4 h-8 a4 4 0 0 1 -4 -4 v-8 a4 4 0 0 1 4 -4 z" fill="#000" />
  </g>
);

const ART: Record<string, React.FC> = {
  mafia: Mafia,
  sherlock: Sherlock,
  cult: Cult,
  ludo: Ludo,
  'guess-number': GuessNumber,
  'team-explain': TeamExplain,
  spy: Spy,
  charades: Charades,
  'truth-or-dare': TruthOrDare,
};

export function GameArt({ id, className = '' }: { id: string; className?: string }) {
  const Art = ART[id] ?? Mafia;
  return (
    <svg viewBox="0 0 120 130" className={className} aria-hidden>
      <Art />
    </svg>
  );
}

/** Larger hero scene for Mafia: two gangsters robbing a safe. */
export function MafiaHero({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 180" className={className} aria-hidden>
      <g {...stroke} stroke="#fff">
        {/* floor */}
        <path d="M0 160 H320" strokeWidth={3} />
        {/* safe */}
        <rect x="120" y="70" width="80" height="90" rx="4" strokeWidth={4} />
        <rect x="132" y="82" width="56" height="66" rx="2" strokeWidth={2} />
        <circle cx="160" cy="115" r="14" strokeWidth={4} />
        <circle cx="160" cy="115" r="5" fill="#fff" />
        <path d="M160 101 v6 M160 123 v6 M146 115 h6 M168 115 h6" strokeWidth={2} />
        {/* money flying */}
        <rect x="205" y="40" width="26" height="14" rx="2" transform="rotate(-20 218 47)" fill="#fff" />
        <rect x="240" y="30" width="26" height="14" rx="2" transform="rotate(15 253 37)" fill="#fff" />
        <rect x="90" y="36" width="26" height="14" rx="2" transform="rotate(25 103 43)" fill="#fff" />
        {/* left gangster */}
        <g transform="translate(40 30)">
          <path d="M6 24 Q30 12 54 24 L50 16 Q30 8 10 16 Z" fill="#fff" />
          <path d="M0 26 Q30 20 60 26" strokeWidth={4} />
          <path d="M14 26 Q14 52 30 54 Q46 52 46 26" />
          <path d="M18 34 L28 36 M32 36 L42 34" strokeWidth={4} />
          <path d="M0 130 L8 62 L30 56 L52 62 L60 130" />
          <path d="M24 58 L30 130 L36 58" fill="#fff" />
          {/* arm reaching to safe */}
          <path d="M52 66 L84 82 L100 76" strokeWidth={5} />
          <path d="M6 66 L-6 100 L4 118" strokeWidth={5} />
        </g>
        {/* right gangster */}
        <g transform="translate(220 30)">
          <path d="M6 24 Q30 12 54 24 L50 16 Q30 8 10 16 Z" fill="#fff" />
          <path d="M0 26 Q30 20 60 26" strokeWidth={4} />
          <path d="M14 26 Q14 52 30 54 Q46 52 46 26" />
          <path d="M18 34 L28 36 M32 36 L42 34" strokeWidth={4} />
          <path d="M32 46 L52 52" strokeWidth={5} />
          <path d="M0 130 L8 62 L30 56 L52 62 L60 130" />
          <path d="M24 58 L30 130 L36 58" fill="#fff" />
          {/* bag */}
          <path d="M8 66 L-16 90 L-20 120" strokeWidth={5} />
          <path d="M-36 96 q16 -20 32 0 v28 h-32 z" fill="#fff" />
          <text x="-28" y="122" fontFamily="Archivo Black" fontSize="18" fill="#12032E" stroke="none">$</text>
          {/* tommy gun */}
          <path d="M52 66 L90 74 L96 68 L112 72" strokeWidth={5} />
        </g>
      </g>
    </svg>
  );
}
