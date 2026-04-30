// Direction 5 — Mountain Mist
// Layered mountain silhouettes with drifting fog. Sun rises slowly behind them.
// Prompt floats in the sky, breathing in/out subtly. Most ambient & cinematic.

const D5Mist = () => {
  const [prompt, setPrompt] = React.useState(() => window.pickPrompt());
  const [fading, setFading] = React.useState(false);
  const greeting = React.useMemo(() => window.getGreeting(), []);

  const next = () => {
    setFading(true);
    setTimeout(() => {
      setPrompt(window.pickPrompt(prompt));
      setFading(false);
    }, 500);
  };

  return (
    <div style={{
      width: 1200, height: 760,
      background: 'linear-gradient(180deg, #f5ede0 0%, #ecd9c4 35%, #d9bfa3 65%, #b89880 100%)',
      position: 'relative', overflow: 'hidden',
      fontFamily: '"Cormorant Garamond", Georgia, serif',
    }}>
      {/* The sun — soft circle behind mountains */}
      <div style={{
        position: 'absolute', left: '50%', top: 240, transform: 'translateX(-50%)',
        width: 240, height: 240, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,225,180,0.95) 0%, rgba(255,210,160,0.6) 40%, transparent 80%)',
        filter: 'blur(2px)',
        animation: 'd5sun 12s ease-in-out infinite',
      }} />
      <style>{`
        @keyframes d5sun {
          0%, 100% { transform: translateX(-50%) translateY(0); opacity: 0.9; }
          50% { transform: translateX(-50%) translateY(-8px); opacity: 1; }
        }
        @keyframes d5drift {
          0% { transform: translateX(-200px); }
          100% { transform: translateX(1400px); }
        }
        @keyframes d5breathe {
          0%, 100% { opacity: 0.95; transform: translate(-50%, 0) scale(1); }
          50% { opacity: 1; transform: translate(-50%, -3px) scale(1.005); }
        }
        @keyframes d5bird {
          0% { transform: translate(0, 0); }
          50% { transform: translate(40px, -8px); }
          100% { transform: translate(80px, 0); }
        }
      `}</style>

      {/* Drifting clouds */}
      {[
        { top: 90, opacity: 0.4, dur: 80, delay: 0, scale: 1 },
        { top: 160, opacity: 0.25, dur: 120, delay: -40, scale: 1.4 },
        { top: 220, opacity: 0.3, dur: 100, delay: -70, scale: 0.9 },
      ].map((c, i) => (
        <div key={i} style={{
          position: 'absolute', left: 0, top: c.top,
          opacity: c.opacity,
          animation: `d5drift ${c.dur}s linear ${c.delay}s infinite`,
        }}>
          <svg width="300" height="60" style={{ transform: `scale(${c.scale})` }}>
            <ellipse cx="60" cy="30" rx="50" ry="14" fill="#faf5e7" />
            <ellipse cx="120" cy="28" rx="60" ry="16" fill="#faf5e7" />
            <ellipse cx="200" cy="32" rx="55" ry="13" fill="#faf5e7" />
          </svg>
        </div>
      ))}

      {/* Distant birds */}
      <div style={{ position: 'absolute', left: 200, top: 180, opacity: 0.5, animation: 'd5bird 30s ease-in-out infinite' }}>
        <svg width="20" height="8"><path d="M 0 4 Q 5 0 10 4 Q 15 0 20 4" stroke="#1a1a1a" strokeWidth="1" fill="none" /></svg>
      </div>
      <div style={{ position: 'absolute', left: 240, top: 196, opacity: 0.4, animation: 'd5bird 30s ease-in-out 2s infinite' }}>
        <svg width="14" height="6"><path d="M 0 3 Q 3.5 0 7 3 Q 10.5 0 14 3" stroke="#1a1a1a" strokeWidth="1" fill="none" /></svg>
      </div>

      {/* Mountain layers — far to near */}
      <svg width="1200" height="760" style={{ position: 'absolute', inset: 0 }}>
        {/* Far mountains */}
        <path d="M 0 480 L 80 420 L 180 460 L 280 380 L 400 440 L 520 400 L 660 450 L 780 390 L 920 440 L 1050 410 L 1200 460 L 1200 760 L 0 760 Z"
          fill="#8a7560" opacity="0.55" />
        {/* Mid mountains */}
        <path d="M 0 560 L 120 480 L 240 540 L 380 460 L 520 520 L 680 470 L 820 530 L 980 480 L 1120 540 L 1200 510 L 1200 760 L 0 760 Z"
          fill="#5a4838" opacity="0.7" />
        {/* Near mountains */}
        <path d="M 0 660 L 100 580 L 220 640 L 360 560 L 500 620 L 640 570 L 780 630 L 940 580 L 1080 640 L 1200 600 L 1200 760 L 0 760 Z"
          fill="#2a1f15" opacity="0.85" />
        {/* Foreground */}
        <path d="M 0 720 L 1200 720 L 1200 760 L 0 760 Z" fill="#1a1208" />
      </svg>

      {/* Mist overlay */}
      <div style={{
        position: 'absolute', left: 0, right: 0, top: 480, height: 200,
        background: 'linear-gradient(180deg, transparent, rgba(245,237,224,0.5) 50%, rgba(245,237,224,0.3) 100%)',
        pointerEvents: 'none',
      }} />

      {/* Header */}
      <div style={{
        position: 'absolute', top: 32, left: 48, right: 48,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontFamily: 'Inter, system-ui, sans-serif', fontSize: 11,
        letterSpacing: '0.35em', textTransform: 'uppercase',
        color: 'rgba(40,30,20,0.6)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <svg width="14" height="14" viewBox="0 0 14 14">
            <circle cx="7" cy="7" r="5" stroke="#1a1a1a" strokeWidth="1" fill="none" />
            <line x1="7" y1="0" x2="7" y2="3" stroke="#1a1a1a" strokeWidth="1" />
            <line x1="7" y1="11" x2="7" y2="14" stroke="#1a1a1a" strokeWidth="1" />
          </svg>
          <span>Serene Prompts</span>
        </div>
        <div style={{ display: 'flex', gap: 28 }}>
          <span style={{ color: '#1a1a1a', borderBottom: '1px solid currentColor', paddingBottom: 2 }}>today</span>
          <span>archive</span>
          <span>about</span>
        </div>
      </div>

      {/* Greeting */}
      <div style={{
        position: 'absolute', top: 110, left: 0, right: 0, textAlign: 'center',
      }}>
        <div style={{
          fontFamily: 'Inter, sans-serif', fontSize: 11,
          letterSpacing: '0.5em', textTransform: 'uppercase',
          color: 'rgba(40,30,20,0.55)', marginBottom: 6,
        }}>
          — Friday · April 30 —
        </div>
        <div style={{
          fontFamily: '"Cormorant Garamond", serif', fontSize: 34, fontStyle: 'italic',
          color: '#1a1a1a', fontWeight: 400,
        }}>
          {greeting.word}.
        </div>
      </div>

      {/* The prompt — floating in the sky */}
      <div style={{
        position: 'absolute', top: 290, left: '50%', width: 720,
        textAlign: 'center', animation: 'd5breathe 6s ease-in-out infinite',
      }}>
        <div style={{
          fontSize: 38, lineHeight: 1.4, color: '#1a1a1a',
          fontWeight: 400, fontStyle: 'italic',
          textWrap: 'pretty',
          opacity: fading ? 0 : 1, transition: 'opacity 0.5s',
          textShadow: '0 2px 20px rgba(255,240,220,0.6)',
        }}>
          “{prompt}”
        </div>
      </div>

      {/* Decorative dash + button */}
      <div style={{
        position: 'absolute', bottom: 110, left: 0, right: 0,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24,
      }}>
        <div style={{ width: 32, height: 1, background: '#a83232' }} />
        <div style={{ display: 'flex', gap: 16 }}>
          <button onClick={next} style={{
            fontFamily: 'Inter, sans-serif', fontSize: 12, letterSpacing: '0.3em',
            textTransform: 'uppercase', color: '#faf5e7',
            background: '#1a1a1a', border: 'none',
            padding: '15px 36px', cursor: 'pointer',
          }}>
            another prompt
          </button>
          <button style={{
            fontFamily: 'Inter, sans-serif', fontSize: 12, letterSpacing: '0.3em',
            textTransform: 'uppercase', color: '#1a1a1a',
            background: 'transparent', border: '1px solid rgba(26,26,26,0.4)',
            padding: '15px 28px', cursor: 'pointer',
          }}>
            ✎ write
          </button>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        position: 'absolute', bottom: 24, left: 48, right: 48,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontFamily: 'Inter, sans-serif', fontSize: 10,
        letterSpacing: '0.3em', textTransform: 'uppercase',
        color: 'rgba(245,237,224,0.85)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ display: 'inline-flex', gap: 2 }}>
            {[8, 14, 6, 11, 9, 7].map((h, i) => (
              <span key={i} style={{
                width: 2, height: h, background: '#faf5e7',
                animation: `d2bar 1.${i + 2}s ease-in-out infinite alternate`,
              }} />
            ))}
          </span>
          forest dawn · 0:42
        </div>
        <span>day 7 · gentle streak</span>
      </div>
    </div>
  );
};

window.D5Mist = D5Mist;
