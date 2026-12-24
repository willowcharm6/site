import { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';


const INK = '#222';
const CORAL = '#ff6b6b';
const YELLOW = '#ffd166';

/* ---------- EDIT ME ---------- */

const numbered = (base, count, ext = 'png', pad = 0) =>
  Array.from({ length: count }, (_, i) => `${base}${String(i + 1).padStart(pad, '0')}.${ext}`);

const FRAMES = numbered('/images/aboutme/apple/Frame', 8);
const FRAME_RATIO = 1; 

const profile = {
  name: 'Charmaine Guo',
  school: 'Northwestern University 2028',
  major: 'Data Science with a minor in Materials Science',
  tagline: 'I love to explore the intersection of data, design, and materials science.',
  headshot: '/images/aboutme/headshot.jpg',
  path: [
    'I entered Northwestern University in 2024 as a Materials Science and Engineering major. My love for materials science was sparked by my AP Chemistry teacher in high school. This course allowed me to explore creating biomaterials out of foodwaste thereby addressing two problems at once. In high school, most of my exposure to engineering came in the form of mechanical engineering, from the robotics team at my high school. I served as president my senior year and knew that I wanted to carry my love for project teams into college. Joining the Formula SAE team has brought me my closest friends and has allowed me to explore a different side of robotics: electrical and software engineering.',
    <>
    Read more here: <Link to="/formula">Formula SAE</Link>
    </>,
    'I have since realized that I love using data to tell stories. Drawing for my passion for hosting events and creating human connection, I hope to pursue a career using data science to make a positive impact. Concurrently, I am still exploring how to apply these skills to materials science. I am also learning french with the goal of studying abroad Fall 2027!',
    <>
    Find my <Link to="/media">past events here</Link>
    </>,
    ''
  ]
};


const interests = [
  { id: 'beli', label: 'Beli', blurb: 'Why eat to live when you can live to eat!', href: 'https://beliapp.co/app/willowww', photo: 'images/aboutme/eating.JPEG' },
  { id: 'strava', label: 'Strava', blurb: 'Path to pro-racer!', href: 'https://strava.app.link/AzbO7CUC78b', photo: 'images/aboutme/running.jpg' },
  { id: 'storygraph', label: 'StoryGraph', blurb: 'Food for the brain.', href: 'https://app.thestorygraph.com/profile/willowcharm6', photo: 'images/aboutme/reading.JPEG' },
  { id: 'makes', label: 'Baking and Sewing', blurb: 'Earth without art is just eh!', href: 'https://www.instagram.com/willows.makes.n.bakes/', photo: 'images/aboutme/baking.png' }
];

const futureInterests = [
  { id: 1, title: 'Something I want to try: knitting', note: 'I already crochet, might as well!' },
  { id: 2, title: 'Something I want to learn: audio mixing', note: 'to host better parties' },
  { id: 3, title: 'Somewhere I want to go: French', note: 'immersion is the best practice!' },
  { id: 4, title: 'Something I want to make: a beanie', note: 'Chicago\'s pretty cold!' }
];

// const teaching = {
//   title: 'Teaching',
//   body: [
//     'A short blurb about your teaching experience: who you taught, what you taught, and what you learned from it.'
//   ],
//   photo: null,
//   page: null // later, set to '/teaching' to show a "See more" button that opens its own page
// };

/* ---------- helpers ---------- */

const dashed = (extra = {}) => ({
  border: `2px dashed ${INK}55`,
  borderRadius: '10px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  fontSize: '0.75rem',
  color: `${INK}88`,
  background: 'rgba(255,255,255,0.5)',
  boxSizing: 'border-box',
  padding: '6px',
  wordBreak: 'break-all',
  ...extra
});

// Shows your image, or a dashed stand-in if there is no src or the file can't be found
const Photo = ({ src, label, style }) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) return <div style={{ ...dashed(), ...style }}>{label}</div>;
  return <img src={src} alt={label} style={style} draggable={false} onError={() => setFailed(true)} />;
};

/* ---------- page ---------- */

const AboutMe = () => {
  const navigate = useNavigate();
  const wrapRef = useRef(null);
  const [frame, setFrame] = useState(0);
  const [missing, setMissing] = useState({});

  // Scroll progress through the page decides which apple frame shows
  useEffect(() => {
    const onScroll = () => {
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      setFrame(Math.min(FRAMES.length - 1, Math.floor(p * FRAMES.length)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const s = {
    page: {
      minHeight: '100vh',
      width: '100vw',
      background: '#fffaf0',
      fontFamily: 'sans-serif',
      color: INK,
      overflowX: 'clip'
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
    polaroid: {
      position: 'relative',
      width: '170px',
      background: 'white',
      padding: '8px 8px 30px',
      boxShadow: '0 4px 10px rgba(0,0,0,0.25)',
      transform: 'rotate(-3deg)',
      marginBottom: '26px'
    },
    tape: {
      position: 'absolute',
      top: '-11px',
      left: '50%',
      width: '70px',
      height: '22px',
      background: 'rgba(255, 209, 102, 0.75)',
      transform: 'translateX(-50%) rotate(3deg)'
    },
    headshot: { width: '100%', aspectRatio: '1 / 1', objectFit: 'cover', display: 'block' },
    name: {
      fontFamily: '"Caveat", cursive',
      fontSize: 'clamp(3rem, 6vw, 5rem)',
      fontWeight: 700,
      lineHeight: 1,
      margin: '0 0 10px'
    },
    meta: { fontSize: '1.1rem', fontWeight: 700, margin: '0 0 6px' },
    tagline: { fontSize: '1.05rem', color: '#555', margin: 0 },
    hint: {
      display: 'inline-block',
      marginTop: '34px',
      fontWeight: 700,
      color: CORAL,
      animation: 'nudge 1.6s ease-in-out infinite'
    },
    sectionTitle: {
      fontFamily: '"Caveat", cursive',
      fontSize: '2.8rem',
      fontWeight: 700,
      margin: '0 0 20px',
      textDecoration: `underline wavy ${YELLOW}`,
      textDecorationThickness: '3px',
      textUnderlineOffset: '8px'
    },
    para: { fontSize: '1.05rem', lineHeight: 1.65, color: '#444', margin: '0 0 14px' },
    interestGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '14px' },
    interestCard: {
      background: 'white',
      border: `2px solid ${INK}`,
      borderRadius: '14px',
      padding: '8px',
      boxShadow: `3px 3px 0 ${INK}`,
      display: 'flex',
      flexDirection: 'column',
      gap: '4px'
    },
    interestPhoto: { width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: '8px', display: 'block' },
    interestLabel: { margin: '6px 0 0', fontWeight: 700 },
    interestBlurb: { margin: 0, fontSize: '0.85rem', color: '#555', lineHeight: 1.4 },
    interestLink: { marginTop: '4px', color: INK, fontWeight: 700, fontSize: '0.85rem' },
    futureList: { listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' },
    futureItem: { display: 'flex', gap: '12px', alignItems: 'flex-start' },
    bullet: {
      flexShrink: 0,
      width: '18px',
      height: '18px',
      borderRadius: '50%',
      border: `2px solid ${INK}`,
      marginTop: '3px'
    },
    futureTitle: { margin: 0, fontWeight: 700, fontSize: '1.05rem' },
    futureNote: { margin: '2px 0 0', fontSize: '0.92rem', color: '#555' },
    teachPhoto: { width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', borderRadius: '10px', display: 'block', marginBottom: '16px' },
    moreButton: {
      marginTop: '8px',
      background: 'white',
      color: INK,
      border: `2px solid ${INK}`,
      borderRadius: '999px',
      padding: '8px 18px',
      fontWeight: 700,
      cursor: 'pointer',
      boxShadow: `3px 3px 0 ${INK}`
    }
  };

  return (
    <div style={s.page}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&display=swap');
        html, body { scrollbar-width: none; -ms-overflow-style: none; }
        html::-webkit-scrollbar, body::-webkit-scrollbar { display: none; }
        @keyframes nudge { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(6px); } }

        /* Desktop: the apple is pinned in the middle, text sits in the side columns */
        .about-stage {
          position: sticky; top: 0; height: 100dvh; margin-bottom: -100dvh;
          display: flex; align-items: center; justify-content: center;
          pointer-events: none; z-index: 1;
        }
        .about-frame-box {
          position: relative;
          width: min(34vw, calc(78dvh * var(--ratio)));
          aspect-ratio: var(--ratio);
        }
        .about-section {
          position: relative; z-index: 2; min-height: 100dvh;
          display: grid; grid-template-columns: 1fr minmax(0, 34vw) 1fr;
          align-items: center; padding: 0 4vw; box-sizing: border-box;
        }
        .about-text { width: 100%; max-width: 440px; justify-self: center; }
        .about-text.left { grid-column: 1; }
        .about-text.right { grid-column: 3; }

        /* Phones: the apple pins to the top and the text scrolls underneath it */
        @media (max-width: 860px) {
          .about-stage { height: 36dvh; margin-bottom: 0; background: #fffaf0; z-index: 5; }
          .about-frame-box { width: min(70vw, calc(30dvh * var(--ratio))); }
          .about-section { display: block; min-height: 64dvh; padding: 28px 22px; }
          .about-text { max-width: 560px; margin: 0 auto; }
        }
      `}</style>

      <button onClick={() => navigate('/')} style={s.backButton}>← Home</button>

      <div ref={wrapRef}>
        {/* The apple */}
        <div className="about-stage">
          <div className="about-frame-box" style={{ '--ratio': FRAME_RATIO }}>
            {FRAMES.map((src, i) => (
              <img
                key={src}
                src={src}
                alt=""
                draggable={false}
                onError={() => setMissing((m) => ({ ...m, [i]: true }))}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  opacity: i === frame ? 1 : 0,
                  transition: 'opacity 0.12s linear'
                }}
              />
            ))}
            
          </div>
        </div>

        {/* 1. Hello */}
        <section className="about-section">
          <div className="about-text left">
            <div style={s.polaroid}>
              <div style={s.tape}></div>
              <Photo src={profile.headshot} label="headshot" style={s.headshot} />
            </div>
            <h1 style={s.name}>{profile.name}</h1>
            <p style={s.meta}>{profile.school} · {profile.major}</p>
            <p style={s.tagline}>{profile.tagline}</p>
            <span style={s.hint}>scroll to take a bite ↓</span>
          </div>
        </section>

        {/* 2. Path */}
        <section className="about-section">
          <div className="about-text right">
            <h2 style={s.sectionTitle}>My path</h2>
            {profile.path.map((p, i) => <p key={i} style={s.para}>{p}</p>)}
          </div>
        </section>

        {/* 3. Interests */}
        <section className="about-section">
          <div className="about-text left">
            <h2 style={s.sectionTitle}>Things I love</h2>
            <div style={s.interestGrid}>
              {interests.map((it) => (
                <div key={it.id} style={s.interestCard}>
                  <Photo src={it.photo} label={it.label} style={s.interestPhoto} />
                  <p style={s.interestLabel}>{it.label}</p>
                  <p style={s.interestBlurb}>{it.blurb}</p>
                  {it.href && (
                    <a href={it.href} target="_blank" rel="noreferrer" style={s.interestLink}>Open →</a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Future interests */}
        <section className="about-section">
          <div className="about-text right">
            <h2 style={s.sectionTitle}>Next up</h2>
            <ul style={s.futureList}>
              {futureInterests.map((f) => (
                <li key={f.id} style={s.futureItem}>
                  <span style={s.bullet}></span>
                  <div>
                    <p style={s.futureTitle}>{f.title}</p>
                    <p style={s.futureNote}>{f.note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 5. Teaching
        <section className="about-section">
          <div className="about-text left">
            <h2 style={s.sectionTitle}>{teaching.title}</h2>
            <Photo src={teaching.photo} label="teaching photo" style={s.teachPhoto} />
            {teaching.body.map((p, i) => <p key={i} style={s.para}>{p}</p>)}
            {teaching.page && (
              <button style={s.moreButton} onClick={() => navigate(teaching.page)}>See more →</button>
            )}
          </div>
        </section> */}
      </div>
    </div>
  );
};

export default AboutMe;