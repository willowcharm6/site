import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const VLOGS_URL = '#'; 

const doodles = [
  { label: 'star', src: '/images/doodles/star1.png', top: '2%', left: '17%', size: 120, rotate: -12 },
  { label: 'star3', src: '/images/doodles/star3.png', top: '8%', left: '35%', size: 150, rotate: 1 },
  { label: 'star2', src: '/images/doodles/star2.png', top: '10%', left: '65%', size: 130, rotate: 18 },
  { label: 'music note', src: '/images/doodles/musicnote.png', top: '13%', left: '-1%', size: 250, rotate: 15 },
  { label: 'sparkle', src: '/images/doodles/sparkle.png', top: '28%', left: '2%', size: 320, rotate: 0 },
  { label: 'arrow', src: '/images/doodles/arrow.png', top: '42%', left: '-2%', size: 400, rotate: 5},
  { label: 'cassette', src: '/images/doodles/cassette.png', top: '62%', left: '7%', size: 300, rotate: -8 },  
  { label: 'picture', src: '/images/doodles/picture.png', top: '74%', left: '-3%', size: 360, rotate: -6 },  
  { label: 'flower', src: '/images/doodles/flower.png', top: '92%', left: '12%', size: 200, rotate: 18 },
  
  { label: 'sound waves', src: '/images/doodles/soundwave.png', top: '-4%', left: '65%', size: 450, rotate: 8 },
  { label: 'lightning', src: '/images/doodles/lightning.png', top: '20%', left: '78%', size: 200, rotate: -20 },  
  { label: 'heart', src: '/images/doodles/heart.png', top: '34%', left: '75%', size: 400, rotate: 12 },  
  { label: 'cloud', src: '/images/doodles/cloud.png', top: '50%', left: '54%', size: 400, rotate: -5 },
  { label: 'headphones', src: '/images/doodles/headphones.png', top: '64%', left: '67%', size: 450, rotate: 10 },
  { label: 'sun', src: '/images/doodles/sun.png', top: '86%', left: '84%', size: 200, rotate: 10 },  
  { label: 'squiggle', src: '/images/doodles/scribble.png', top: '85%', left: '47%', size: 400, rotate: -90 }
];

const FREQ_MIN = 88;
const FREQ_MAX = 98;

const stations = [
  {
    id: 'news',
    freq: 89.3,
    name: 'WNUR News',
    tagline: '89.3 FM · Evanston',
    stories: [
      { id: 1, title: 'Berry Good Music: How Strawberry Guy Swept the Internet', date: '2026-11-18', description: 'Listeners of WNUR, you probably find new music right here on the radio. But how do people discover it on social media? Charmaine Guo went to a Strawberry Guy concert to find out.', href: 'https://wnurnews.org/berry-good-music-how-strawberry-guy-swept-the-internet/' },
      { id: 2, title: 'The Eyes Never Lie: A Conversation on Sleep and the Circadian Rhythm with Dr. Sabra Abbott', date: '2026-11-13', description: 'We often ignore signs from our body telling us about lack of food, water, or sleep, but how exactly do researchers understand sleep and its relationship with the body? Charmaine Guo dives into how your pupils may give more information than you expect.', href: 'https://wnurnews.org/the-eyes-never-lie-a-conversation-on-sleep-and-the-circadian-rhythm-with-dr-sabra-abbott/' },
      { id: 3, title: 'A Dangerous Reflection: The Fight for Bird-Safe Buildings at Northwestern', date: '2026-11-09', description: 'Bird collisions remain a concern at Northwestern, even as the University works to make its buildings safer for migrating birds. Charmaine Guo reports on a recent spike in collisions and calls for further action. (Produced in collaboration with Leanna Brown.)', href: "https://wnurnews.org/a-dangerous-reflection-the-fight-for-bird-safe-buildings-at-northwestern/" }
    
    ]
  }
//   {
//     id: 'show',
//     freq: 92.5,
//     name: 'Station two',
//     tagline: 'Your show or segment',
//     stories: [
//       { id: 1, title: 'Episode / piece title', date: '2026-01-10', description: 'What this one was about.', href: null },
//       { id: 2, title: 'Episode / piece title', date: '2025-12-04', description: 'What this one was about.', href: null }
//     ]
//   },
//   {
//     id: 'extra',
//     freq: 95.7,
//     name: 'Station three',
//     tagline: 'Specials, interviews, anything else',
//     stories: [
//       { id: 1, title: 'Piece title', date: '2025-10-18', description: 'What this one was about.', href: null }
//     ]
//   }
];

const canvaEvents = [
  { id: 1, title: 'Create Custom Posters with Canva', date: 'Oct 2026', place: 'Northwestern', description: 'Taught a workshop on how to find and modify Canva templates and worked with The Garage to provide poster printing services as an end of workshop take home.', photo: 'images/events/Poster-event.png' },
  { id: 2, title: 'SASE Portfolio Making Workshop', date: 'Nov 2026', place: 'Northwestern', description: 'Taught a workshop on how to create a professional portfolio using Canva websites.', photo: 'images/events/SASE-portfolio.png' },
  { id: 3, title: 'Holiday Card Making Event', date: 'Dec 2026', place: 'Northwestern', description: 'Organized a creative session for making holiday cards and provided Canva print shop coupons for attendees to mail home the cards that they made.', photo: 'images/events/Card-Workshop.png' }
];

const hostedEvents = [
  { id: 1, title: "Lunar? I hardly know 'er!", date: 'Feb 2026', place: 'Northwestern', description: 'Celebration of lunar new year since this is a holiday traditionally celebrated with family and friends. I provided food and people were able to mingle and meet new friends.', photo: null },
  { id: 2, title: 'Asharmaine Birthday', date: 'June 2026', place: 'The Garage', description: 'A duo birthday party for me and my friend as we have summer birthdays. There were many crafts and everyone left with their own paper hat.', photo: 'images/events/Asharmaine.png' },
  { id: 3, title: 'Housewarming', date: 'Oct 2026', place: 'Northwestern', description: 'A housewarming party to celebrate the new offcampus home.', photo: 'images/events/housewarming.png' }
];

/* ---------- helpers ---------- */

const INK = '#222';
const CORAL = '#ff6b6b';
const YELLOW = '#ffd166';
const TEAL = '#4ecdc4';

const fmtDate = (d) =>
  new Date(`${d}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

const dashed = (extra = {}) => ({
  border: `2px dashed ${INK}55`,
  borderRadius: '12px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  fontSize: '0.75rem',
  color: `${INK}88`,
  background: 'rgba(255,255,255,0.4)',
  boxSizing: 'border-box',
  ...extra
});

const Doodle = ({ label, src, top, left, size = 90, rotate = 0 }) => (
  <div
    style={{
      position: 'absolute',
      top,
      left,
      width: size,
      height: size,
      transform: `rotate(${rotate}deg)`,
      pointerEvents: 'none',
      zIndex: 0
    }}
  >
    {src ? (
      <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
    ) : (
      <div style={{ ...dashed(), width: '100%', height: '100%' }}>doodle:<br />{label}</div>
    )}
  </div>
);

const IconSlot = ({ label, src, size = 56 }) =>
  src ? (
    <img src={src} alt={label} style={{ width: size, height: size, objectFit: 'contain' }} />
  ) : (
    <div style={{ ...dashed({ borderRadius: '50%' }), width: size, height: size, fontSize: '0.6rem' }}></div>
  );

/* ---------- page ---------- */

const MediaPage = () => {
  const navigate = useNavigate();
  const [freq, setFreq] = useState(89.3);
  const [tab, setTab] = useState('canva');
  const [activeEvent, setActiveEvent] = useState(null);

  const tuned = stations.find((s) => Math.abs(s.freq - freq) <= 0.25);
  const eventList = tab === 'canva' ? canvaEvents : hostedEvents;

  useEffect(() => {
    if (!activeEvent) return;
    const onKey = (e) => e.key === 'Escape' && setActiveEvent(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeEvent]);

  const styles = {
    page: {
      position: 'relative',
      minHeight: '100vh',
      width: '100vw',
      background: '#fffaf0',
      backgroundImage: 'radial-gradient(#00000012 1.5px, transparent 1.5px)',
      backgroundSize: '26px 26px',
      overflow: 'hidden',
      fontFamily: 'sans-serif',
      color: INK
    },
    content: {
      position: 'relative',
      zIndex: 1,
      maxWidth: '900px',
      margin: '0 auto',
      padding: '70px 24px 120px',
      display: 'flex',
      flexDirection: 'column',
      gap: '70px'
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
    hero: { textAlign: 'center' },
    onAir: {
      display: 'inline-block',
      background: CORAL,
      color: 'white',
      fontWeight: 800,
      letterSpacing: '0.2em',
      padding: '8px 22px',
      borderRadius: '10px',
      border: `3px solid ${INK}`,
      animation: 'onAirPulse 1.8s ease-in-out infinite'
    },
    title: { fontFamily: '"Caveat", cursive', fontSize: 'calc(2.5rem + 3vw)', fontWeight: 700, margin: '16px 0 4px' },
    tagline: { color: '#666', fontSize: '1.05rem', margin: 0 },
    sectionTitle: {
      fontFamily: '"Caveat", cursive',
      fontSize: '2.4rem',
      fontWeight: 700,
      margin: '0 0 24px',
      textDecoration: `underline wavy ${YELLOW}`,
      textDecorationThickness: '3px',
      textUnderlineOffset: '8px'
    },

    /* radio */
    radio: {
      background: TEAL,
      border: `3px solid ${INK}`,
      borderRadius: '24px',
      padding: '28px',
      display: 'flex',
      flexDirection: 'column',
      gap: '24px',
      boxShadow: `8px 8px 0 ${INK}`
    },
    radioTop: { display: 'flex', flexWrap: 'wrap', gap: '28px', alignItems: 'center' },
    speaker: {
      width: '130px',
      height: '130px',
      borderRadius: '50%',
      background: `repeating-radial-gradient(circle, ${INK} 0 2px, #fff 2px 9px)`,
      border: `3px solid ${INK}`,
      flexShrink: 0
    },
    controls: { flex: 1, minWidth: '260px' },
    freqRow: { display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', marginBottom: '12px' },
    freq: {
      background: INK,
      color: '#7CFC00',
      fontFamily: '"Courier New", monospace',
      padding: '4px 12px',
      borderRadius: '6px',
      fontSize: '1.2rem'
    },
    stationLabel: { fontFamily: '"Caveat", cursive', fontSize: '1.8rem', fontWeight: 700 },
    markers: { position: 'relative', height: '34px', marginTop: '4px' },
    marker: {
      position: 'absolute',
      transform: 'translateX(-50%)',
      fontSize: '0.7rem',
      fontWeight: 700,
      whiteSpace: 'nowrap',
      textAlign: 'center',
      cursor: 'pointer',
      background: 'none',
      border: 'none',
      color: INK,
      padding: 0
    },
    screen: {
      background: 'white',
      border: `3px solid ${INK}`,
      borderRadius: '16px',
      padding: '18px'
    },
    screenHeader: { margin: '0 0 12px', fontWeight: 700, fontSize: '1.05rem' },
    storyList: { maxHeight: '300px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px', paddingRight: '6px' },
    story: { border: `2px solid ${INK}`, borderRadius: '12px', padding: '12px 14px', background: '#fffdf5' },
    airDate: {
      display: 'inline-block',
      background: YELLOW,
      border: `2px solid ${INK}`,
      borderRadius: '999px',
      padding: '2px 10px',
      fontSize: '0.75rem',
      fontWeight: 700,
      marginBottom: '6px'
    },
    storyTitle: { margin: '0 0 4px', fontSize: '1.05rem' },
    storyText: { margin: 0, fontSize: '0.92rem', lineHeight: 1.45, color: '#444' },
    listen: { display: 'inline-block', marginTop: '8px', color: INK, fontWeight: 700, fontSize: '0.9rem' },
    staticBox: {
      height: '200px',
      borderRadius: '10px',
      background: 'repeating-linear-gradient(0deg, #555 0 2px, #bbb 2px 4px, #888 4px 6px)',
      animation: 'staticShift 0.25s steps(4) infinite',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    staticText: {
      background: 'rgba(0,0,0,0.7)',
      color: '#7CFC00',
      fontFamily: '"Courier New", monospace',
      padding: '8px 16px',
      borderRadius: '6px'
    },

    /* events */
    tabs: { display: 'flex', gap: '10px', marginBottom: '24px', flexWrap: 'wrap' },
    tab: (active) => ({
      background: active ? YELLOW : 'white',
      color: INK,
      border: `2px solid ${INK}`,
      borderRadius: '999px',
      padding: '8px 18px',
      fontWeight: 700,
      cursor: 'pointer',
      boxShadow: active ? `3px 3px 0 ${INK}` : 'none'
    }),
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: '22px' },
    card: {
      background: 'white',
      border: `2px dashed ${INK}`,
      borderRadius: '14px',
      padding: '10px',
      cursor: 'pointer',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      transition: 'transform 0.2s ease'
    },
    thumb: { width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: '8px', display: 'block' },
    cardTitle: { fontWeight: 700, fontSize: '0.95rem', margin: 0 },
    cardMeta: { color: '#777', fontSize: '0.8rem', margin: 0 },
    overlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: 'rgba(128, 128, 128, 0.7)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 3000,
      padding: '20px',
      boxSizing: 'border-box'
    },
    modal: {
      position: 'relative',
      background: 'white',
      border: `3px solid ${INK}`,
      borderRadius: '18px',
      padding: '20px',
      width: '100%',
      maxWidth: '640px',
      maxHeight: '90vh',
      overflowY: 'auto',
      boxShadow: `8px 8px 0 ${INK}`
    },
    modalPhoto: { 
        width: '100%', 
        aspectRatio: '16 / 9', 
        objectFit: 'cover', 
        borderRadius: '10px', 
        display: 'block' 
    },
    closeButton: {
        position: 'absolute',
        top: '10px',
        right: '10px',
        background: 'white',
        border: `2px solid ${INK}`,
        borderRadius: '50%',
        width: '36px',
        height: '36px',
        padding: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: INK,
        cursor: 'pointer',
        zIndex: 2    
    },

    /* more */
    tiles: { display: 'flex', flexWrap: 'wrap', gap: '20px' },
    tile: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      background: 'white',
      border: `2px solid ${INK}`,
      borderRadius: '14px',
      padding: '12px 22px 12px 12px',
      color: INK,
      textDecoration: 'none',
      fontWeight: 700,
      fontSize: '1rem',
      cursor: 'pointer',
      boxShadow: `4px 4px 0 ${INK}`,
      transition: 'transform 0.15s ease'
    }
  };

  const tilt = [-1.5, 1, -0.5, 1.5];
  const hoverOn = (e) => (e.currentTarget.style.transform = 'translate(-2px, -2px)');
  const hoverOff = (e) => (e.currentTarget.style.transform = 'none');

  return (
    <div style={styles.page}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&display=swap');
        html, body { scrollbar-width: none; -ms-overflow-style: none; }
        html::-webkit-scrollbar, body::-webkit-scrollbar { display: none; }
        button.close-btn:focus, button.close-btn:focus-visible { outline: none; }
        button.close-btn:focus-visible { box-shadow: 0 0 0 3px white, 0 0 0 5px ${INK}; }

        html, body { scrollbar-width: none; -ms-overflow-style: none; }
        html::-webkit-scrollbar, body::-webkit-scrollbar { display: none; }
        
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&display=swap');
        @keyframes onAirPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(255,107,107,0.6); }
          50% { box-shadow: 0 0 22px 6px rgba(255,107,107,0.6); }
        }
        @keyframes staticShift {
          from { background-position: 0 0; }
          to { background-position: 0 12px; }
        }
        .dial {
          -webkit-appearance: none; appearance: none;
          width: 100%; height: 44px; margin: 0;
          background: transparent; cursor: pointer;
        }
        .dial::-webkit-slider-runnable-track {
          height: 44px; border-radius: 8px; border: 2px solid ${INK};
          background: repeating-linear-gradient(90deg, ${INK} 0 2px, transparent 2px 10%), white;
        }
        .dial::-moz-range-track {
          height: 44px; border-radius: 8px; border: 2px solid ${INK};
          background: repeating-linear-gradient(90deg, ${INK} 0 2px, transparent 2px 10%), white;
        }
        .dial::-webkit-slider-thumb {
          -webkit-appearance: none; width: 6px; height: 60px; margin-top: -9px;
          background: ${CORAL}; border: 2px solid ${INK}; border-radius: 3px;
        }
        .dial::-moz-range-thumb {
          width: 6px; height: 60px; background: ${CORAL}; border: 2px solid ${INK}; border-radius: 3px;
        }
      `}</style>

      <button onClick={() => navigate('/')} style={styles.backButton}>← Back</button>

      {doodles.map((d) => <Doodle key={d.label} {...d} />)}

      <div style={styles.content}>
        <header style={styles.hero}>
          <span style={styles.onAir}>ON AIR</span>
          <h1 style={styles.title}>Media</h1>
          <p style={styles.tagline}>Radio, events, and everything I make for other people to see and hear.</p>
        </header>

        {/* WNUR radio */}
        <section>
          <h2 style={styles.sectionTitle}>WNUR</h2>
          <div style={styles.radio}>
            <div style={styles.radioTop}>
              <div style={styles.speaker}></div>
              <div style={styles.controls}>
                <div style={styles.freqRow}>
                  <span style={styles.freq}>{freq.toFixed(1)} FM</span>
                  <span style={styles.stationLabel}>{tuned ? tuned.name : 'tuning…'}</span>
                </div>
                <input
                  className="dial"
                  type="range"
                  min={FREQ_MIN}
                  max={FREQ_MAX}
                  step="0.1"
                  value={freq}
                  onChange={(e) => setFreq(parseFloat(e.target.value))}
                  aria-label="Tuning dial"
                />
                <div style={styles.markers}>
                  {stations.map((s) => (
                    <button
                      key={s.id}
                      style={{ ...styles.marker, left: `${((s.freq - FREQ_MIN) / (FREQ_MAX - FREQ_MIN)) * 100}%` }}
                      onClick={() => setFreq(s.freq)}
                    >
                      ▲<br />{s.freq.toFixed(1)}
                    </button>
                  ))}
                </div>
              </div>
              <IconSlot label="microphone" src="/images/wnurnews.png" size={70} />
            </div>

            <div style={styles.screen}>
              {tuned ? (
                <>
                  <p style={styles.screenHeader}>{tuned.name} · {tuned.tagline}</p>
                  <div style={styles.storyList}>
                    {tuned.stories.map((st) => (
                      <div key={st.id} style={styles.story}>
                        <span style={styles.airDate}>Aired {fmtDate(st.date)}</span>
                        <h3 style={styles.storyTitle}>{st.title}</h3>
                        <p style={styles.storyText}>{st.description}</p>
                        {st.href && (
                          <a href={st.href} target="_blank" rel="noreferrer" style={styles.listen}>Listen →</a>
                        )}
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div style={styles.staticBox}>
                  <span style={styles.staticText}>turn the dial to find a station</span>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Events */}
        <section>
          <h2 style={styles.sectionTitle}>Events</h2>
          <div style={styles.tabs}>
            <button style={styles.tab(tab === 'canva')} onClick={() => setTab('canva')}>Campus Canvassador</button>
            <button style={styles.tab(tab === 'hosted')} onClick={() => setTab('hosted')}>Events I Hosted</button>
          </div>
          <div style={styles.grid}>
            {eventList.map((ev, i) => (
              <div
                key={ev.id}
                style={{ ...styles.card, transform: `rotate(${tilt[i % tilt.length]}deg)` }}
                onClick={() => setActiveEvent(ev)}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'rotate(0deg) scale(1.05)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = `rotate(${tilt[i % tilt.length]}deg)`)}
              >
                {ev.photo ? (
                  <img src={ev.photo} alt={ev.title} style={styles.thumb} />
                ) : (
                  <div style={{ ...dashed(), ...styles.thumb }}></div>
                )}
                <h3 style={styles.cardTitle}>{ev.title}</h3>
                <p style={styles.cardMeta}>{ev.date}</p>
              </div>
            ))}
          </div>
        </section>

        {/* More */}
        <section>
          <h2 style={styles.sectionTitle}>More</h2>
          <div style={styles.tiles}>
            <button
              style={{ ...styles.tile, font: 'inherit', fontWeight: 700 }}
              onClick={() => navigate('/photography')}
              onMouseEnter={hoverOn}
              onMouseLeave={hoverOff}
            >
              <IconSlot label="camera" src="images/camera.png" size={44} />
              Photography
            </button>
            <a
              href={VLOGS_URL}
              target="_blank"
              rel="noreferrer"
              style={{ ...styles.tile, font: 'inherit', fontWeight: 700 }}
              onMouseEnter={hoverOn}
              onMouseLeave={hoverOff}
            >
              <IconSlot label="video camera" size={44} />
              Vlogs
            </a>
          </div>
        </section>
      </div>

      {/* Event modal (condensed card → enlarged) */}
      {activeEvent && (
        <div style={styles.overlay} onClick={() => setActiveEvent(null)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" aria-label="Close" style={styles.closeButton} onClick={() => setActiveEvent(null)}>
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 3 L13 13 M13 3 L3 13" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </button>
            {activeEvent.photo ? (
              <img src={activeEvent.photo} alt={activeEvent.title} style={styles.modalPhoto} />
            ) : (
              <div style={{ ...dashed(), ...styles.modalPhoto }}></div>
            )}
            <h3 style={{ fontSize: '1.5rem', margin: '16px 0 4px' }}>{activeEvent.title}</h3>
            <p style={styles.cardMeta}>{activeEvent.date} · {activeEvent.place}</p>
            <p style={{ lineHeight: 1.55, marginBottom: 0 }}>{activeEvent.description}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MediaPage;