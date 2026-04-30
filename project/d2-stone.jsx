// Direction 2 — Stone Garden (karesansui)
// A still pond with a single stone. Concentric ripples animate behind the
// prompt. Vast negative space, prompt floats centered like a haiku on water.

const D2Stone = () => {
  const [prompt, setPrompt] = React.useState(() => window.pickPrompt());
  const [rippleKey, setRippleKey] = React.useState(0);
  const [fading, setFading] = React.useState(false);
  const greeting = React.useMemo(() => window.getGreeting(), []);

  const next = () => {
    setFading(true);
    setRippleKey(k => k + 1);
    setTimeout(() => {
      setPrompt(window.pickPrompt(prompt));
      setFading(false);
    }, 400);
  };

  return (
    <div style={{
      width: 960, height: 720,
      background: 'radial-gradient(ellipse at 50% 40%, #f5f1e8 0%, #ebe4d4 70%, #ddd2bc 100%)',
      position: 'relative', overflow: 'hidden',
      fontFamily: '"Cormorant Garamond", Georgia, serif',
    }}>
      {/* Header chrome */}
      <div style={{
        position: 'absolute', top: 28, left: 40, right: 40,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11,
        letterSpacing: '0.3em', textTransform: 'uppercase',
        color: 'rgba(40,30,20,0.5)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 18, height: 18, borderRadius: '50%', border: '1.5px solid #1a1a1a' }} />
          <span>Serene Prompts</span>
        </div>
        <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
      </div>

      {/* Sand rake lines (horizontal) */}
      <svg width="960" height="720" style={{ position: 'absolute', inset: 0, opacity: 0.18 }}>
        {[...Array(14)].map((_, i) => (
          <line key={i} x1="0" y1={80 + i * 45} x2="960" y2={80 + i * 45}
            stroke="#1a1a1a" strokeWidth="0.5" strokeDasharray="2 6" />
        ))}
      </svg>

      {/* Ripples around the stone */}
      <div key={rippleKey} style={{
        position: 'absolute', left: '50%', top: 360, transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
      }}>
        {[1, 2, 3].map(i => (
          <div key={i} style={{
            position: 'absolute', left: '50%', top: '50%',
            width: 80, height: 80, borderRadius: '50%',
            border: '1px solid rgba(26,26,26,0.2)',
            transform: 'translate(-50%, -50%)',
            animation: `d2ripple 4s ease-out ${i * 0.6}s infinite`,
          }} />
        ))}
      </div>

      <style>{`
        @keyframes d2ripple {
          0% { width: 60px; height: 60px; opacity: 0.5; }
          100% { width: 700px; height: 700px; opacity: 0; }
        }
      `}</style>

      {/* The stone */}
      <div style={{
        position: 'absolute', left: '50%', top: 360, transform: 'translate(-50%, -50%)',
        width: 24, height: 18, borderRadius: '50% 50% 45% 45% / 60% 60% 40% 40%',
        background: 'radial-gradient(ellipse at 35% 35%, #4a4038 0%, #2a221c 100%)',
        boxShadow: '0 6px 12px rgba(0,0,0,0.3), 0 0 0 8px rgba(26,26,26,0.04)',
      }} />

      {/* Greeting above */}
      <div style={{
        position: 'absolute', top: 130, left: 0, right: 0, textAlign: 'center',
        fontFamily: 'Caveat, cursive', fontSize: 32, color: '#1a1a1a',
        fontWeight: 400,
      }}>
        {greeting.word}.
      </div>
      <div style={{
        position: 'absolute', top: 178, left: 0, right: 0, textAlign: 'center',
        fontFamily: 'Inter, sans-serif', fontSize: 11,
        letterSpacing: '0.4em', textTransform: 'uppercase',
        color: 'rgba(40,30,20,0.5)',
      }}>
        — {greeting.sub} —
      </div>

      {/* The prompt — large, centered, floating */}
      <div style={{
        position: 'absolute', top: 240, left: '50%', transform: 'translateX(-50%)',
        width: 620, textAlign: 'center',
        fontSize: 32, lineHeight: 1.45, color: '#1a1a1a',
        fontWeight: 400, fontStyle: 'italic',
        textWrap: 'pretty',
        opacity: fading ? 0 : 1, transition: 'opacity 0.4s',
      }}>
        {prompt}
      </div>

      {/* Decorative dash */}
      <div style={{
        position: 'absolute', top: 480, left: '50%', transform: 'translateX(-50%)',
        width: 40, height: 1, background: '#a83232',
      }} />

      {/* Action area */}
      <div style={{
        position: 'absolute', bottom: 80, left: 0, right: 0,
        display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 32,
      }}>
        <button onClick={next} style={{
          fontFamily: 'Inter, sans-serif', fontSize: 12, letterSpacing: '0.3em',
          textTransform: 'uppercase', color: '#faf5e7',
          background: '#1a1a1a', border: 'none',
          padding: '16px 36px', cursor: 'pointer',
        }}>
          another prompt
        </button>
        <button style={{
          fontFamily: 'Inter, sans-serif', fontSize: 12, letterSpacing: '0.3em',
          textTransform: 'uppercase', color: 'rgba(40,30,20,0.6)',
          background: 'transparent', border: 'none',
          padding: '16px 0', cursor: 'pointer',
        }}>
          ✎ journal this
        </button>
      </div>

      {/* Bottom audio strip */}
      <div style={{
        position: 'absolute', bottom: 24, left: 40, right: 40,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontFamily: 'Inter, sans-serif', fontSize: 10,
        letterSpacing: '0.25em', textTransform: 'uppercase',
        color: 'rgba(40,30,20,0.45)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{
            display: 'inline-flex', gap: 2,
          }}>
            {[8, 14, 6, 11, 9].map((h, i) => (
              <span key={i} style={{
                width: 2, height: h, background: '#a83232',
                animation: `d2bar 1.${i + 2}s ease-in-out infinite alternate`,
              }} />
            ))}
          </span>
          ambient pond · playing
        </div>
        <span>tap stone to refresh</span>
      </div>
      <style>{`@keyframes d2bar { from { opacity: 0.4; } to { opacity: 1; } }`}</style>
    </div>
  );
};

window.D2Stone = D2Stone;
