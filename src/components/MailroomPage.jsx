import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

/* ---------- EDIT ME ----------
   Each letter lives in one cubby. `slot` is its cubby number (0-29, reading left to right,
   top to bottom, 6 per row). Leave photo/sticker as null to show a dashed stand-in,
   or set them to paths in /public, e.g. photo: '/images/mailroom/jan-photo.jpg'. */

const SIGN_OFF = 'love,';
const NAME = 'Charmaine';
const COLS = 6;
const ROWS = 5;

const placeholderBody = [
  'Write your letter for this month here. Tell them what you have been up to, what you are into right now, and anything you want to pass along.',
  'Add a second paragraph if you need one.',
  'Thanks for being here.'
];

const letters = [
  { id: 'jan', month: 'January', date: 'January 2026', slot: 1, tint: '#ff6b6b', photo: null, sticker: null, body: placeholderBody },
  { id: 'feb', month: 'February', date: 'February 2026', slot: 3, tint: '#ffd166', photo: null, sticker: null, body: placeholderBody },
  { id: 'mar', month: 'March', date: 'March 2026', slot: 5, tint: '#4ecdc4', photo: null, sticker: null, body: placeholderBody },
  { id: 'apr', month: 'April', date: 'April 2026', slot: 7, tint: '#ff6b6b', photo: null, sticker: null, body: placeholderBody },
  { id: 'may', month: 'May', date: 'May 2026', slot: 10, tint: '#ffd166', photo: null, sticker: null, body: placeholderBody },
  { id: 'jun', month: 'June', date: 'June 2026', slot: 12, tint: '#4ecdc4', photo: null, sticker: null, body: placeholderBody },
  { id: 'jul', month: 'July', date: 'July 2026', slot: 14, tint: '#ff6b6b', photo: null, sticker: null, body: placeholderBody },
  { id: 'aug', month: 'August', date: 'August 2026', slot: 19, tint: '#ffd166', photo: null, sticker: null, body: placeholderBody },
  { id: 'sep', month: 'September', date: 'September 2026', slot: 21, tint: '#4ecdc4', photo: null, sticker: null, body: placeholderBody },
  { id: 'oct', month: 'October', date: 'October 2026', slot: 24, tint: '#ff6b6b', photo: null, sticker: null, body: placeholderBody },
  { id: 'nov', month: 'November', date: 'November 2026', slot: 26, tint: '#ffd166', photo: null, sticker: null, body: placeholderBody },
  { id: 'dec', month: 'December', date: 'December 2026', slot: 28, tint: '#4ecdc4', photo: null, sticker: null, body: placeholderBody }
];

/* ---------- helpers ---------- */

const INK = '#2b2118';

const dashed = (extra = {}) => ({
  border: `2px dashed ${INK}55`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  fontSize: '0.8rem',
  color: `${INK}88`,
  background: 'rgba(255,255,255,0.5)',
  boxSizing: 'border-box',
  ...extra
});

// Little envelope drawn in SVG so it works without any image files
const Envelope = ({ tint }) => (
  <svg viewBox="0 0 100 68" style={{ width: '100%', display: 'block', filter: 'drop-shadow(0 3px 3px rgba(0,0,0,0.4))' }}>
    <rect x="1" y="1" width="98" height="66" rx="3" fill="#f7f0e1" stroke="#8a6d4b" strokeWidth="1.5" />
    <path d="M2 2 L50 40 L98 2" fill="none" stroke="#8a6d4b" strokeWidth="1.5" />
    <rect x="76" y="9" width="16" height="19" fill={tint} stroke="#fff" strokeWidth="1.5" strokeDasharray="2 1.5" />
  </svg>
);

/* ---------- page ---------- */

const MailroomPage = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const styles = {
    page: {
      height: '100dvh',
      width: '100vw',
      boxSizing: 'border-box',
      overflow: 'hidden',
      background: '#efe6d2',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'sans-serif'
    },
    backButton: {
      position: 'fixed',
      top: '20px',
      left: '20px',
      padding: '10px 20px',
      cursor: 'pointer',
      zIndex: 500,
      backgroundColor: 'white',
      color: 'black'
    },
    wall: {
      width: 'min(94vw, calc((100dvh - 110px) * 1.05))',
      aspectRatio: '1.05 / 1',
      display: 'flex',
      flexDirection: 'column',
      background: '#a63f2f',
      border: '6px solid #7e2a1d',
      borderRadius: '6px',
      boxShadow: '0 20px 40px rgba(0,0,0,0.35)'
    },
    sign: {
      height: '13%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Georgia, "Times New Roman", serif',
      fontWeight: 700,
      letterSpacing: '0.25em',
      color: '#f1d79a',
      fontSize: 'clamp(1rem, 4.2dvh, 2.6rem)',
      textShadow: '0 2px 2px rgba(0,0,0,0.4)',
      borderBottom: '4px solid #7e2a1d'
    },
    grid: {
      flex: 1,
      minHeight: 0,
      display: 'grid',
      gridTemplateColumns: `repeat(${COLS}, 1fr)`,
      gridTemplateRows: `repeat(${ROWS}, 1fr)`,
      gap: '4px 6px',
      padding: '10px'
    },
    cell: { display: 'flex', flexDirection: 'column', minHeight: 0, minWidth: 0 },
    cubby: {
      flex: 1,
      minHeight: 0,
      background: '#6d2419',
      boxShadow: 'inset 0 8px 12px rgba(0,0,0,0.55), inset 3px 0 6px rgba(0,0,0,0.3)',
      borderBottom: '5px solid #bd5442',
      overflow: 'hidden'
    },
    letterBtn: {
      width: '100%',
      height: '100%',
      background: 'none',
      border: 'none',
      padding: '0 0 4%',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'center'
    },
    plate: {
      height: 'clamp(10px, 2.3dvh, 20px)',
      margin: '3px 12% 0',
      background: 'linear-gradient(#e9d49b, #b9964f)',
      border: '1px solid #6b5326',
      borderRadius: '2px',
      color: '#3a2c0e',
      fontSize: 'clamp(0.4rem, 1.15dvh, 0.7rem)',
      fontWeight: 700,
      letterSpacing: '0.08em',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },

    /* letter modal */
    overlay: {
      position: 'fixed',
      inset: 0,
      backgroundColor: 'rgba(60, 40, 30, 0.6)',
      backdropFilter: 'blur(6px)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 3000,
      padding: '16px',
      boxSizing: 'border-box'
    },
    scroller: {
      position: 'relative',
      width: 'min(560px, 94vw)',
      maxHeight: '92dvh',
      overflowY: 'auto',
      scrollbarWidth: 'none',
      borderRadius: '4px',
      animation: 'letterOpen 0.35s ease-out'
    },
    paper: {
      position: 'relative',
      background: '#fdfaf2',
      padding: '34px 34px 44px',
      boxShadow: '0 18px 40px rgba(0,0,0,0.45)'
    },
    folds: {
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      background: `linear-gradient(to bottom,
        rgba(0,0,0,0) 0%, rgba(0,0,0,0) 31%,
        rgba(0,0,0,0.05) 32.8%, rgba(0,0,0,0.17) 33.3%, rgba(255,255,255,0.6) 33.7%, rgba(255,255,255,0) 35.5%,
        rgba(0,0,0,0) 64%,
        rgba(0,0,0,0.05) 65.8%, rgba(0,0,0,0.17) 66.3%, rgba(255,255,255,0.6) 66.7%, rgba(255,255,255,0) 68.5%,
        rgba(0,0,0,0) 100%)`
    },
    closeButton: {
      position: 'fixed',
      top: '24px',
      right: '24px',
      background: 'white',
      border: `2px solid ${INK}`,
      borderRadius: '50%',
      width: '38px',
      height: '38px',
      fontSize: '22px',
      cursor: 'pointer',
      zIndex: 3001
    },
    date: { fontSize: '0.8rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8a7a68', margin: '0 0 6px' },
    month: { fontFamily: '"Caveat", cursive', fontSize: '2.8rem', fontWeight: 700, margin: '0 0 18px', color: INK },
    polaroid: {
      position: 'relative',
      background: 'white',
      padding: '10px 10px 36px',
      boxShadow: '0 4px 10px rgba(0,0,0,0.25)',
      transform: 'rotate(-1.5deg)',
      margin: '0 6px 34px'
    },
    tape: {
      position: 'absolute',
      top: '-12px',
      left: '50%',
      width: '90px',
      height: '24px',
      background: 'rgba(255, 209, 102, 0.75)',
      transform: 'translateX(-50%) rotate(3deg)'
    },
    photo: { width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', display: 'block' },
    sticker: {
      position: 'absolute',
      bottom: '-30px',
      right: '-22px',
      width: '96px',
      height: '96px',
      transform: 'rotate(12deg)'
    },
    greeting: { fontFamily: '"Caveat", cursive', fontSize: '1.7rem', fontWeight: 700, margin: '0 0 8px' },
    para: { fontFamily: '"Caveat", cursive', fontSize: '1.5rem', lineHeight: 1.5, margin: '0 0 12px', color: '#3b3025' }
  };

  return (
    <div style={styles.page}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&display=swap');
        @keyframes letterOpen {
          from { opacity: 0; transform: translateY(40px) rotate(-2deg) scale(0.96); }
          to { opacity: 1; transform: none; }
        }
        .env { width: 80%; transform: rotate(var(--rot)); transform-origin: bottom center; transition: transform 0.2s ease; }
        .cubby-letter:hover .env, .cubby-letter:focus-visible .env { transform: translateY(-10%) rotate(0deg); }
        .scroller-hide::-webkit-scrollbar { display: none; }
      `}</style>

      {/* Change '/mailclub' to your mail club page's route */}
      <button onClick={() => navigate('/mailclub')} style={styles.backButton}>← Back</button>

      <div style={styles.wall}>
        <div style={styles.sign}>MAIL ROOM</div>

        <div style={styles.grid}>
          {Array.from({ length: COLS * ROWS }, (_, i) => {
            const letter = letters.find((l) => l.slot === i);
            const rot = ((i * 37) % 13) - 6;
            return (
              <div key={i} style={styles.cell}>
                <div style={styles.cubby}>
                  {letter && (
                    <button
                      className="cubby-letter"
                      style={styles.letterBtn}
                      onClick={() => setOpen(letter)}
                      aria-label={`Open the ${letter.month} letter`}
                    >
                      <div className="env" style={{ '--rot': `${rot}deg` }}>
                        <Envelope tint={letter.tint} />
                      </div>
                    </button>
                  )}
                </div>
                <div style={styles.plate}>{letter ? letter.month.slice(0, 3).toUpperCase() : ''}</div>
              </div>
            );
          })}
        </div>
      </div>

      {open && (
        <div style={styles.overlay} onClick={() => setOpen(null)}>
          <button
            style={styles.closeButton}
            onClick={(e) => {
              e.stopPropagation();
              setOpen(null);
            }}
          >
            &times;
          </button>

          <div className="scroller-hide" style={styles.scroller} onClick={(e) => e.stopPropagation()}>
            <div style={styles.paper}>
              <p style={styles.date}>{open.date}</p>
              <h2 style={styles.month}>{open.month}</h2>

              <div style={styles.polaroid}>
                <div style={styles.tape}></div>
                {open.photo ? (
                  <img src={open.photo} alt={`${open.month} photo`} style={styles.photo} />
                ) : (
                  <div style={{ ...dashed(), ...styles.photo }}>photo of the month</div>
                )}
                <div style={styles.sticker}>
                  {open.sticker ? (
                    <img src={open.sticker} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  ) : (
                    <div style={{ ...dashed({ borderRadius: '50%' }), width: '100%', height: '100%' }}>sticker</div>
                  )}
                </div>
              </div>

              <p style={styles.greeting}>Dear friend,</p>
              {open.body.map((p, i) => (
                <p key={i} style={styles.para}>{p}</p>
              ))}
              <p style={{ ...styles.para, marginTop: '18px', marginBottom: 0 }}>
                {SIGN_OFF}<br />{NAME}
              </p>

              {/* tri-fold creases */}
              <div style={styles.folds}></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MailroomPage;