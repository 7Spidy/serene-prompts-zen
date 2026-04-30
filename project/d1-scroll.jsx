// Direction 1 — Hanging Scroll (kakemono)
// A vertical rice-paper scroll hanging from a wooden rod, prompt rendered
// vertically-aware on the paper surface. Subtle paper grain and ink bleed.

const D1Scroll = () => {
  const [prompt, setPrompt] = React.useState(() => window.pickPrompt());
  const [fading, setFading] = React.useState(false);
  const greeting = React.useMemo(() => window.getGreeting(), []);

  const next = () => {
    setFading(true);
    setTimeout(() => {
      setPrompt(window.pickPrompt(prompt));
      setFading(false);
    }, 350);
  };

  return (
    <div style={{
      width: 720, height: 900,
      background: 'linear-gradient(180deg, #ebe4d4 0%, #e0d7c2 100%)',
      position: 'relative', overflow: 'hidden',
      fontFamily: '"Cormorant Garamond", Georgia, serif',
    }}>
      {/* Sumi-e mountain whisper */}
      <svg width="720" height="900" style={{ position: 'absolute', inset: 0, opacity: 0.08 }}>
        <path d="M 0 720 Q 180 600 280 660 T 520 640 T 720 690 L 720 900 L 0 900 Z" fill="#1a1a1a" />
        <path d="M 0 760 Q 220 680 360 720 T 720 740 L 720 900 L 0 900 Z" fill="#1a1a1a" opacity="0.4" />
      </svg>

      {/* Top header — minimal */}
      <div style={{
        position: 'absolute', top: 32, left: 0, right: 0,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '0 48px',
        fontFamily: 'Inter, system-ui, sans-serif',
        fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase',
        color: 'rgba(40,30,20,0.55)',
      }}>
        <span>序 · Serene Prompts</span>
        <span>{greeting.word.toLowerCase()}</span>
      </div>

      {/* Wooden rod */}
      <div style={{
        position: 'absolute', top: 92, left: 130, width: 460, height: 14,
        background: 'linear-gradient(180deg, #5a3f28 0%, #3d2817 50%, #2a1c10 100%)',
        borderRadius: 7,
        boxShadow: '0 3px 8px rgba(0,0,0,0.25)',
      }}>
        <div style={{ position: 'absolute', left: -8, top: 1, width: 12, height: 12, borderRadius: '50%', background: '#2a1c10' }} />
        <div style={{ position: 'absolute', right: -8, top: 1, width: 12, height: 12, borderRadius: '50%', background: '#2a1c10' }} />
      </div>

      {/* Hanging cord */}
      <div style={{ position: 'absolute', top: 92, left: 360, width: 1, height: -34, background: '#3d2817' }} />

      {/* The scroll paper */}
      <div style={{
        position: 'absolute', top: 105, left: 175, width: 370, minHeight: 600,
        background: 'linear-gradient(180deg, #faf5e7 0%, #f5efdc 50%, #ede4cc 100%)',
        boxShadow: '0 20px 60px rgba(60,40,20,0.25), inset 0 0 60px rgba(180,150,100,0.15)',
        padding: '60px 44px 50px',
        backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence baseFrequency='0.85' numOctaves='2' seed='3'/><feColorMatrix values='0 0 0 0 0.4 0 0 0 0 0.3 0 0 0 0 0.2 0 0 0 0.06 0'/></filter><rect width='200' height='200' filter='url(%23n)'/></svg>")`,
      }}>
        {/* Paper edge tear */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 6,
          background: 'linear-gradient(180deg, rgba(0,0,0,0.15), transparent)',
        }} />

        {/* Vertical accent line */}
        <div style={{
          position: 'absolute', top: 40, bottom: 80, left: 28, width: 1,
          background: 'linear-gradient(180deg, transparent, rgba(40,30,20,0.25) 30%, rgba(40,30,20,0.25) 70%, transparent)',
        }} />

        {/* Greeting kanji-style */}
        <div style={{
          fontSize: 13, letterSpacing: '0.4em', textTransform: 'uppercase',
          color: '#a83232', fontFamily: 'Inter, sans-serif', fontWeight: 500,
          marginBottom: 32,
        }}>
          a prompt for you
        </div>

        {/* The prompt */}
        <div style={{
          fontSize: 26, lineHeight: 1.55, color: '#1a1a1a',
          fontWeight: 400, fontStyle: 'italic',
          textWrap: 'pretty',
          opacity: fading ? 0 : 1, transition: 'opacity 0.35s',
          minHeight: 280,
        }}>
          {prompt}
        </div>

        {/* Red seal */}
        <div style={{
          position: 'absolute', bottom: 60, right: 44,
          width: 44, height: 44, borderRadius: 4,
          background: '#a83232', color: '#faf5e7',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'Cormorant Garamond, serif', fontSize: 22, fontWeight: 600,
          transform: 'rotate(-4deg)',
          boxShadow: '0 2px 4px rgba(0,0,0,0.15)',
        }}>
          静
        </div>
      </div>

      {/* Bottom rod */}
      <div style={{
        position: 'absolute', top: 720, left: 165, width: 390, height: 10,
        background: 'linear-gradient(180deg, #5a3f28, #3d2817)',
        borderRadius: 5,
      }} />

      {/* Action button */}
      <div style={{ position: 'absolute', bottom: 70, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <button onClick={next} style={{
          fontFamily: 'Inter, sans-serif', fontSize: 12, letterSpacing: '0.3em',
          textTransform: 'uppercase', color: '#1a1a1a',
          background: 'transparent', border: '1px solid rgba(26,26,26,0.4)',
          padding: '14px 32px', borderRadius: 0, cursor: 'pointer',
        }}>
          another prompt
        </button>
      </div>

      {/* Audio toggle */}
      <div style={{
        position: 'absolute', bottom: 30, right: 32,
        fontFamily: 'Inter, sans-serif', fontSize: 10, letterSpacing: '0.25em',
        textTransform: 'uppercase', color: 'rgba(40,30,20,0.5)',
        display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#a83232' }} />
        ambient · on
      </div>
    </div>
  );
};

window.D1Scroll = D1Scroll;
