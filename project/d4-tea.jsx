// Direction 4 — Tea Ceremony
// Top-down view of a tea bowl with steam rising. Prompt sits inside the bowl.
// Warm wood tones, ceramic textures, the prompt steeps as the user reads.

const D4Tea = () => {
  const [prompt, setPrompt] = React.useState(() => window.pickPrompt());
  const [fading, setFading] = React.useState(false);
  const greeting = React.useMemo(() => window.getGreeting(), []);

  const next = () => {
    setFading(true);
    setTimeout(() => {
      setPrompt(window.pickPrompt(prompt));
      setFading(false);
    }, 400);
  };

  return (
    <div style={{
      width: 880, height: 760,
      background: `
        radial-gradient(ellipse at 50% 40%, #d4b896 0%, #b89770 40%, #8a6a48 100%)
      `,
      position: 'relative', overflow: 'hidden',
      fontFamily: '"Cormorant Garamond", Georgia, serif',
    }}>
      {/* Wood grain */}
      <svg width="880" height="760" style={{ position: 'absolute', inset: 0, opacity: 0.18, mixBlendMode: 'multiply' }}>
        {[...Array(20)].map((_, i) => (
          <path key={i}
            d={`M 0 ${i * 40} Q 220 ${i * 40 + (i % 3) * 8} 440 ${i * 40 + (i % 2) * 4} T 880 ${i * 40}`}
            stroke="#3d2817" strokeWidth="0.7" fill="none" opacity={0.3 + (i % 3) * 0.2}
          />
        ))}
      </svg>

      {/* Header */}
      <div style={{
        position: 'absolute', top: 28, left: 36, right: 36,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11,
        letterSpacing: '0.3em', textTransform: 'uppercase',
        color: 'rgba(245,235,210,0.85)',
      }}>
        <span>Serene Prompts · 茶</span>
        <span>{greeting.word}</span>
      </div>

      {/* Steam */}
      <div style={{ position: 'absolute', left: '50%', top: 130, transform: 'translateX(-50%)', pointerEvents: 'none' }}>
        {[0, 1, 2].map(i => (
          <div key={i} style={{
            position: 'absolute',
            left: `${-15 + i * 15}px`, top: 0,
            width: 30, height: 100,
            background: 'radial-gradient(ellipse at 50% 100%, rgba(245,235,210,0.5) 0%, transparent 70%)',
            filter: 'blur(8px)',
            animation: `d4steam ${4 + i}s ease-in-out ${i * 0.7}s infinite`,
          }} />
        ))}
      </div>
      <style>{`
        @keyframes d4steam {
          0% { transform: translateY(20px) scaleX(0.8); opacity: 0; }
          40% { opacity: 0.6; }
          100% { transform: translateY(-80px) scaleX(1.4); opacity: 0; }
        }
      `}</style>

      {/* Saucer (outer ring) */}
      <div style={{
        position: 'absolute', left: '50%', top: 380, transform: 'translate(-50%, -50%)',
        width: 620, height: 620, borderRadius: '50%',
        background: 'radial-gradient(circle at 40% 35%, #6b4a2a 0%, #3d2817 80%)',
        boxShadow: '0 0 0 1px rgba(0,0,0,0.3), 0 30px 80px rgba(0,0,0,0.4)',
      }} />

      {/* The bowl */}
      <div style={{
        position: 'absolute', left: '50%', top: 380, transform: 'translate(-50%, -50%)',
        width: 540, height: 540, borderRadius: '50%',
        background: `
          radial-gradient(circle at 40% 30%, #faf5e7 0%, #ebe4d4 30%, #d4c8a8 70%, #b8a878 100%)
        `,
        boxShadow: 'inset 0 0 60px rgba(60,40,20,0.3), inset 8px 8px 30px rgba(255,250,235,0.5)',
        border: '2px solid rgba(60,40,20,0.4)',
      }}>
        {/* Tea surface */}
        <div style={{
          position: 'absolute', inset: 30, borderRadius: '50%',
          background: 'radial-gradient(circle at 45% 40%, #8a6a3a 0%, #5a3f1a 70%, #3d2810 100%)',
          boxShadow: 'inset 0 0 40px rgba(0,0,0,0.4)',
        }}>
          {/* Tea ripples */}
          <div style={{
            position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)',
            width: '85%', height: '85%', borderRadius: '50%',
            border: '1px solid rgba(255,240,220,0.08)',
          }} />

          {/* Greeting */}
          <div style={{
            position: 'absolute', top: 60, left: 0, right: 0, textAlign: 'center',
            fontFamily: 'Inter, sans-serif', fontSize: 10,
            letterSpacing: '0.4em', textTransform: 'uppercase',
            color: 'rgba(245,235,210,0.55)',
          }}>
            {greeting.sub}
          </div>

          {/* Prompt floating on tea */}
          <div style={{
            position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            width: 360, textAlign: 'center',
            fontSize: 22, lineHeight: 1.5, color: '#faf5e7',
            fontWeight: 400, fontStyle: 'italic',
            textWrap: 'pretty',
            opacity: fading ? 0 : 1, transition: 'opacity 0.4s',
            textShadow: '0 1px 8px rgba(0,0,0,0.3)',
          }}>
            {prompt}
          </div>

          {/* Tea leaf */}
          <div style={{
            position: 'absolute', bottom: 70, left: '50%', transform: 'translateX(-50%) rotate(20deg)',
            width: 12, height: 4, borderRadius: '50%',
            background: '#1a1a1a', opacity: 0.6,
          }} />
        </div>
      </div>

      {/* Side ornaments */}
      <div style={{
        position: 'absolute', left: 60, top: '50%', transform: 'translateY(-50%)',
        fontFamily: 'Caveat, cursive', fontSize: 18, color: 'rgba(245,235,210,0.65)',
        writingMode: 'vertical-rl', letterSpacing: '0.2em',
      }}>
        steep · sip · reflect
      </div>

      <div style={{
        position: 'absolute', right: 60, top: '50%', transform: 'translateY(-50%)',
        fontFamily: 'Inter, sans-serif', fontSize: 10, color: 'rgba(245,235,210,0.55)',
        writingMode: 'vertical-rl', letterSpacing: '0.4em', textTransform: 'uppercase',
      }}>
        — a moment of yours —
      </div>

      {/* Action button */}
      <div style={{
        position: 'absolute', bottom: 56, left: 0, right: 0,
        display: 'flex', justifyContent: 'center', gap: 20,
      }}>
        <button onClick={next} style={{
          fontFamily: 'Inter, sans-serif', fontSize: 11, letterSpacing: '0.3em',
          textTransform: 'uppercase', color: '#faf5e7',
          background: 'rgba(26,26,26,0.6)',
          border: '1px solid rgba(245,235,210,0.4)', backdropFilter: 'blur(8px)',
          padding: '13px 30px', cursor: 'pointer',
        }}>
          ↻ pour another
        </button>
      </div>

      {/* Audio strip */}
      <div style={{
        position: 'absolute', bottom: 18, left: '50%', transform: 'translateX(-50%)',
        fontFamily: 'Inter, sans-serif', fontSize: 9,
        letterSpacing: '0.35em', textTransform: 'uppercase',
        color: 'rgba(245,235,210,0.5)',
      }}>
        ♪ koto strings · low
      </div>
    </div>
  );
};

window.D4Tea = D4Tea;
