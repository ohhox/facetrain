// faceTrain — Animated face mascot
// Friendly cartoon face that demonstrates mouth exercises
// Usage: <Mascot pose="openWide" size={200} />

const SKIN = '#F4CBA8';
const SKIN_SHADOW = '#E5B294';
const HAIR = '#5C3A1E';
const HAIR_SHADOW = '#3F2510';
const SHIRT = '#A6CFFF';
const SHIRT_SHADOW = '#7FB1ED';
const LIPS = '#D97B72';
const LIPS_DARK = '#A85048';
const MOUTH_DARK = '#3D1B1B';
const TONGUE = '#F08785';
const TEETH = '#FAFAFA';
const EYE = '#1A1A2E';
const BLUSH = '#F5A38F';

function Mascot({ pose = 'neutral', size = 200, animated = true, side = 'right' }) {
  // Mouth element by pose
  const mouth = renderMouth(pose, side);
  const cheekPuff = pose === 'puff';
  const cheekSuck = pose === 'suck';
  const eyeStyle = pose === 'puff' ? 'squint' : pose === 'suck' ? 'squint' : 'open';

  // small idle bob for some poses, side-to-side for jaw
  const wrapClass = animated && pose === 'jawCircle' ? 'jaw-rotate' : '';

  return (
    <div style={{ width: size, height: size, position: 'relative' }} className={wrapClass}>
      <style>{`
        @keyframes jawRotate {
          0%   { transform: rotate(-3deg); }
          25%  { transform: rotate(0deg) translateY(1px); }
          50%  { transform: rotate(3deg); }
          75%  { transform: rotate(0deg) translateY(-1px); }
          100% { transform: rotate(-3deg); }
        }
        .jaw-rotate svg { animation: jawRotate 2.4s ease-in-out infinite; transform-origin: 50% 65%; }
        @keyframes tongueWag {
          0%, 100% { transform: translateX(-6px); }
          50%      { transform: translateX(6px); }
        }
        .tongue-wag { animation: tongueWag 1.4s ease-in-out infinite; }
        @keyframes blink {
          0%, 92%, 100% { transform: scaleY(1); }
          95%           { transform: scaleY(0.1); }
        }
        .blink { animation: blink 4.2s ease-in-out infinite; transform-origin: center; }
        @keyframes puffBreath {
          0%, 100% { transform: scale(1); }
          50%      { transform: scale(1.06); }
        }
        .breathe { animation: puffBreath 2.2s ease-in-out infinite; transform-origin: 50% 60%; }
      `}</style>
      <svg viewBox="0 0 240 240" width={size} height={size} style={{ display: 'block' }}>
        {/* shirt collar at the bottom */}
        <defs>
          <linearGradient id="shirtGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={SHIRT} />
            <stop offset="1" stopColor={SHIRT_SHADOW} />
          </linearGradient>
          <linearGradient id="hairGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={HAIR} />
            <stop offset="1" stopColor={HAIR_SHADOW} />
          </linearGradient>
          <radialGradient id="skinGrad" cx="0.5" cy="0.45" r="0.6">
            <stop offset="0" stopColor="#F8D5B6" />
            <stop offset="1" stopColor={SKIN} />
          </radialGradient>
        </defs>

        {/* SHIRT */}
        <path d="M40 230 C 60 195, 90 188, 120 188 C 150 188, 180 195, 200 230 L 200 240 L 40 240 Z" fill="url(#shirtGrad)" />
        {/* Neck */}
        <rect x="106" y="178" width="28" height="22" rx="10" fill={SKIN_SHADOW} />

        {/* HEAD shape — slightly rounded */}
        <ellipse cx="120" cy="110" rx="68" ry="76" fill="url(#skinGrad)" />

        {/* cheeks blush */}
        <ellipse cx={cheekPuff ? 64 : cheekSuck ? 82 : 72} cy={cheekPuff ? 138 : 132} rx={cheekPuff ? 22 : cheekSuck ? 8 : 14} ry={cheekPuff ? 18 : cheekSuck ? 14 : 9} fill={BLUSH} opacity="0.55" className={cheekPuff ? 'breathe' : ''} />
        <ellipse cx={cheekPuff ? 176 : cheekSuck ? 158 : 168} cy={cheekPuff ? 138 : 132} rx={cheekPuff ? 22 : cheekSuck ? 8 : 14} ry={cheekPuff ? 18 : cheekSuck ? 14 : 9} fill={BLUSH} opacity="0.55" className={cheekPuff ? 'breathe' : ''} />

        {/* extra cheek bulge when puffing */}
        {cheekPuff && (
          <>
            <ellipse cx="58" cy="135" rx="20" ry="22" fill="url(#skinGrad)" className="breathe" />
            <ellipse cx="182" cy="135" rx="20" ry="22" fill="url(#skinGrad)" className="breathe" />
          </>
        )}

        {/* cheek suck shadow */}
        {cheekSuck && (
          <>
            <path d="M 60 120 Q 78 145 70 168" stroke={SKIN_SHADOW} strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.7" />
            <path d="M 180 120 Q 162 145 170 168" stroke={SKIN_SHADOW} strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.7" />
          </>
        )}

        {/* HAIR — bowl cut style */}
        <path d="M52 92 C 50 50, 90 32, 120 32 C 150 32, 190 50, 188 92 C 188 78, 175 70, 160 72 C 150 60, 130 56, 120 58 C 110 56, 90 60, 80 72 C 65 70, 52 78, 52 92 Z" fill="url(#hairGrad)" />
        {/* Bangs */}
        <path d="M62 88 C 68 72, 90 64, 120 66 C 150 64, 172 72, 178 88 C 168 80, 152 78, 140 86 C 128 80, 118 82, 108 90 C 96 78, 78 80, 62 88 Z" fill={HAIR_SHADOW} opacity="0.55" />
        {/* Side hair */}
        <path d="M52 92 Q 50 130 58 156 Q 56 138 60 118 Z" fill={HAIR_SHADOW} opacity="0.7" />
        <path d="M188 92 Q 190 130 182 156 Q 184 138 180 118 Z" fill={HAIR_SHADOW} opacity="0.7" />

        {/* EYEBROWS */}
        <path d="M78 96 Q 90 90 102 96" stroke={HAIR_SHADOW} strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M138 96 Q 150 90 162 96" stroke={HAIR_SHADOW} strokeWidth="4" fill="none" strokeLinecap="round" />

        {/* EYES */}
        <g className="blink">
          {eyeStyle === 'squint' ? (
            <>
              <path d="M78 116 Q 90 122 102 116" stroke={EYE} strokeWidth="3.5" fill="none" strokeLinecap="round" />
              <path d="M138 116 Q 150 122 162 116" stroke={EYE} strokeWidth="3.5" fill="none" strokeLinecap="round" />
            </>
          ) : (
            <>
              <ellipse cx="90" cy="118" rx="7" ry="10" fill={EYE} />
              <ellipse cx="150" cy="118" rx="7" ry="10" fill={EYE} />
              <circle cx="92" cy="115" r="2.5" fill="#fff" />
              <circle cx="152" cy="115" r="2.5" fill="#fff" />
            </>
          )}
        </g>

        {/* NOSE */}
        <path d="M120 134 Q 116 144 120 150 Q 124 152 126 148" stroke={SKIN_SHADOW} strokeWidth="2.5" fill="none" strokeLinecap="round" />

        {/* MOUTH (varies by pose) */}
        <g transform="translate(120,168)">
          {mouth}
        </g>
      </svg>
    </div>
  );
}

function renderMouth(pose, side) {
  switch (pose) {
    case 'openWide':
      return (
        <>
          {/* big open O, dark interior */}
          <ellipse cx="0" cy="0" rx="22" ry="26" fill={MOUTH_DARK} />
          <ellipse cx="0" cy="0" rx="22" ry="26" fill="none" stroke={LIPS_DARK} strokeWidth="3" />
          {/* tongue inside */}
          <ellipse cx="0" cy="14" rx="13" ry="6" fill={TONGUE} opacity="0.85" />
          {/* top lip highlight */}
          <path d="M-20 -14 Q 0 -22 20 -14" stroke={LIPS} strokeWidth="2" fill="none" opacity="0.6" />
        </>
      );
    case 'lipPress':
      return (
        <>
          <path d="M -22 0 Q 0 -3 22 0 Q 0 6 -22 0 Z" fill={LIPS} />
          <line x1="-22" y1="0" x2="22" y2="0" stroke={LIPS_DARK} strokeWidth="1.5" />
        </>
      );
    case 'smile':
      return (
        <>
          {/* wide upward smile */}
          <path d="M -28 -4 Q 0 22 28 -4 Q 0 8 -28 -4 Z" fill={LIPS} />
          <path d="M -28 -4 Q 0 22 28 -4" stroke={LIPS_DARK} strokeWidth="2" fill="none" />
          {/* teeth peek */}
          <path d="M -18 0 Q 0 12 18 0 L 18 4 Q 0 14 -18 4 Z" fill={TEETH} />
          <line x1="-10" y1="3" x2="-10" y2="9" stroke={LIPS_DARK} strokeWidth="0.8" opacity="0.4" />
          <line x1="0"   y1="4" x2="0"   y2="11" stroke={LIPS_DARK} strokeWidth="0.8" opacity="0.4" />
          <line x1="10"  y1="3" x2="10"  y2="9" stroke={LIPS_DARK} strokeWidth="0.8" opacity="0.4" />
        </>
      );
    case 'pucker':
      return (
        <>
          {/* small pursed forward lips */}
          <ellipse cx="0" cy="0" rx="8" ry="9" fill={LIPS} />
          <ellipse cx="0" cy="0" rx="4" ry="5" fill={LIPS_DARK} />
          <path d="M -14 -2 Q -8 -8 0 -8" stroke={LIPS_DARK} strokeWidth="1.5" fill="none" opacity="0.5" />
          <path d="M 14 -2 Q 8 -8 0 -8" stroke={LIPS_DARK} strokeWidth="1.5" fill="none" opacity="0.5" />
        </>
      );
    case 'smilePucker':
      // intermediate — smile-ish with center pucker
      return (
        <>
          <path d="M -22 -4 Q 0 12 22 -4 Q 0 6 -22 -4 Z" fill={LIPS} />
          <ellipse cx="0" cy="0" rx="5" ry="6" fill={LIPS_DARK} />
        </>
      );
    case 'tongueOut':
      return (
        <>
          {/* open mouth */}
          <ellipse cx="0" cy="0" rx="20" ry="16" fill={MOUTH_DARK} />
          <ellipse cx="0" cy="0" rx="20" ry="16" fill="none" stroke={LIPS_DARK} strokeWidth="2.5" />
          {/* tongue sticking down out of mouth */}
          <path d="M -12 4 Q -10 28 0 32 Q 10 28 12 4 Z" fill={TONGUE} />
          <line x1="0" y1="8" x2="0" y2="26" stroke={LIPS_DARK} strokeWidth="1.2" opacity="0.5" />
        </>
      );
    case 'tongueSide':
      const dx = side === 'left' ? -14 : 14;
      return (
        <>
          <ellipse cx="0" cy="0" rx="20" ry="14" fill={MOUTH_DARK} />
          <ellipse cx="0" cy="0" rx="20" ry="14" fill="none" stroke={LIPS_DARK} strokeWidth="2.5" />
          <g className="tongue-wag">
            <ellipse cx="0" cy="2" rx="9" ry="6" fill={TONGUE} />
          </g>
        </>
      );
    case 'puff':
      return (
        <>
          {/* closed pursed lips (lips sealed for puff) */}
          <path d="M -16 -2 Q 0 6 16 -2 Q 0 2 -16 -2 Z" fill={LIPS} />
          <line x1="-16" y1="-1" x2="16" y2="-1" stroke={LIPS_DARK} strokeWidth="1.5" />
        </>
      );
    case 'suck':
      return (
        <>
          {/* tiny puckered fish mouth */}
          <ellipse cx="0" cy="0" rx="6" ry="7" fill={LIPS} />
          <ellipse cx="0" cy="0" rx="3" ry="4" fill={LIPS_DARK} />
        </>
      );
    case 'jawCircle':
      return (
        <>
          <ellipse cx="0" cy="2" rx="14" ry="10" fill={MOUTH_DARK} />
          <ellipse cx="0" cy="2" rx="14" ry="10" fill="none" stroke={LIPS_DARK} strokeWidth="2" />
          <ellipse cx="0" cy="6" rx="8" ry="3" fill={TONGUE} opacity="0.7" />
        </>
      );
    case 'neutral':
    default:
      return (
        <>
          {/* gentle smile */}
          <path d="M -16 -2 Q 0 8 16 -2" stroke={LIPS_DARK} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </>
      );
  }
}

Object.assign(window, { Mascot });
