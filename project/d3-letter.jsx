// Direction 3 — Folded Letter (origami unfold)
// Prompt arrives as a folded paper that unfolds with crease lines visible.
// Warm letterpress feel, hand-stamped date, deckled edges.

const D3Letter = () => {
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

  const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <div style={{
      width: 760, height: 880,
      background: '#e8e2d4',
      backgroundImage: `
        radial-gradient(circle at 20% 30%, rgba(245,235,210,0.4) 0%, transparent 50%),
        radial-gradient(circle at 80% 70%, rgba(220,200,170,0.3) 0%, transparent 50%)
      `,
      position: 'relative', overflow: 'hidden',
      fontFamily: '"Cormorant Garamond", Georgia, serif',
    }}>
      {/* Floating particles */}
      {[...Array(12)].map((_, i) => (
        <div key={i} style={{
          position: 'absolute',
          width: 2, height: 2, borderRadius: '50%',
          background: 'rgba(168, 50, 50, 0.3)',
          top: `${(i * 73) % 100}%`,
          left: `${(i * 41) % 100}%`,
          animation: `d3float ${8 + (i % 4)}s ease-in-out ${i * 0.4}s infinite`,
        }} />
      ))}
      <style>{`
        @keyframes d3float {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.3; }
          50% { transform: translateY(-30px) translateX(10px); opacity: 0.7; }
        }
      `}</style>

      {/* Top header */}
      <div style={{
        position: 'absolute', top: 36, left: 48, right: 48,
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
      }}>
        <div>
          <div style={{
            fontFamily: 'Caveat, cursive', fontSize: 26, color: '#1a1a1a',
          }}>Serene Prompts</div>
          <div style={{
            fontFamily: 'Inter, sans-serif', fontSize: 10,
            letterSpacing: '0.35em', textTransform: 'uppercase',
            color: 'rgba(40,30,20,0.5)', marginTop: 2,
          }}>a quiet correspondence</div>
        </div>
        <div style={{
          fontFamily: 'Inter, sans-serif', fontSize: 11,
          letterSpacing: '0.25em', textTransform: 'uppercase',
          color: 'rgba(40,30,20,0.55)', textAlign: 'right',
        }}>
          <div>{today}</div>
          <div style={{ marginTop: 2 }}>{greeting.word}</div>
        </div>
      </div>

      {/* The letter */}
      <div style={{
        position: 'absolute', top: 130, left: 80, right: 80, height: 620,
        background: 'linear-gradient(135deg, #fdf9ed 0%, #f7efd8 100%)',
        boxShadow: '0 30px 80px rgba(60,40,20,0.2), 0 12px 30px rgba(60,40,20,0.1)',
        clipPath: 'polygon(0 2%, 1% 0, 99% 1%, 100% 3%, 100% 97%, 99% 100%, 1% 99%, 0 98%)',
      }}>
        {/* Crease lines (faint) */}
        <div style={{
          position: 'absolute', left: 0, right: 0, top: '33%',
          height: 1, background: 'linear-gradient(90deg, transparent, rgba(40,30,20,0.12) 20%, rgba(40,30,20,0.12) 80%, transparent)',
        }} />
        <div style={{
          position: 'absolute', left: 0, right: 0, top: '66%',
          height: 1, background: 'linear-gradient(90deg, transparent, rgba(40,30,20,0.12) 20%, rgba(40,30,20,0.12) 80%, transparent)',
        }} />

        {/* "Dear you" salutation */}
        <div style={{
          position: 'absolute', top: 60, left: 60,
          fontFamily: 'Caveat, cursive', fontSize: 28, color: '#1a1a1a',
        }}>
          Dear you,
        </div>

        {/* The prompt — handwritten feel */}
        <div style={{
          position: 'absolute', top: 130, left: 60, right: 60,
          fontSize: 30, lineHeight: 1.5, color: '#1a1a1a',
          fontFamily: '"Cormorant Garamond", serif',
          fontStyle: 'italic', fontWeight: 400,
          textWrap: 'pretty',
          opacity: fading ? 0 : 1, transition: 'opacity 0.4s',
        }}>
          {prompt}
        </div>

        {/* Sign-off */}
        <div style={{
          position: 'absolute', bottom: 100, right: 70,
          fontFamily: 'Caveat, cursive', fontSize: 22, color: 'rgba(40,30,20,0.6)',
          textAlign: 'right',
        }}>
          with stillness,<br />
          <span style={{ color: '#a83232' }}>— SP</span>
        </div>

        {/* Wax seal */}
        <div style={{
          position: 'absolute', bottom: 50, left: 60,
          width: 56, height: 56, borderRadius: '50%',
          background: 'radial-gradient(circle at 35% 30%, #c4453f 0%, #8a2424 60%, #5a1818 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'Cormorant Garamond, serif', fontSize: 22, color: 'rgba(255,240,220,0.85)',
          fontWeight: 600,
          boxShadow: '0 3px 6px rgba(0,0,0,0.2), inset -3px -3px 6px rgba(0,0,0,0.3)',
          transform: 'rotate(-8deg)',
        }}>SP</div>
      </div>

      {/* Bottom controls */}
      <div style={{
        position: 'absolute', bottom: 56, left: 0, right: 0,
        display: 'flex', justifyContent: 'center', gap: 24,
      }}>
        <button onClick={next} style={{
          fontFamily: 'Inter, sans-serif', fontSize: 11, letterSpacing: '0.3em',
          textTransform: 'uppercase', color: '#1a1a1a',
          background: 'transparent', border: '1px solid #1a1a1a',
          padding: '14px 28px', cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <span>✉</span> open another letter
        </button>
      </div>

      {/* Audio chip */}
      <div style={{
        position: 'absolute', bottom: 16, left: '50%', transform: 'translateX(-50%)',
        fontFamily: 'Inter, sans-serif', fontSize: 9,
        letterSpacing: '0.3em', textTransform: 'uppercase',
        color: 'rgba(40,30,20,0.4)',
      }}>
        ♪ rain on paper · softly playing
      </div>
    </div>
  );
};

window.D3Letter = D3Letter;
