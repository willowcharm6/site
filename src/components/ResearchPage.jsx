import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const INK = '#222';

/* numbered('/images/research/GM/', 10) -> ['/images/research/GM/1.png', ... '/images/research/GM/10.png']
   ratio = width ÷ height of the images (16 / 9 for slides, 3 / 4 or similar for a vertical poster).
   Every project is a list of `slides`; a single poster or slide is just a list of one. */
const numbered = (base, count, ext = 'png', pad = 0) =>
  Array.from({ length: count }, (_, i) => `${base}${String(i + 1).padStart(pad, '0')}.${ext}`);

const stations = [
  {
    id: 'DTC1',
    title: 'Design, Thinking, and Communication 1',
    subtitle: 'Jan 2025 - March 2025: Skynet System',
    thumb: '/images/research/Skynet.png',
    slides: numbered('/images/research/skynet/Skynet System t4s13w25 Final Report-', 66),
    ratio: 17 / 22,
    rotation: -1
  },
  {
    id: 'DTC2',
    title: 'Design, Thinking, and Communication 2',
    subtitle: 'April 2025 - June 2025: Steam Engine Museum Exhibit',
    thumb: '/images/research/STEAM-team.jpg',
    slides: numbered('/images/research/STEAM/STEAM-', 14),
    ratio: 16 / 9,
    rotation: 2
  },
  {
    id: 'spin',
    title: 'Spin Research',
    subtitle: 'Oct 2024 - June 2025: Structural color with ethyl cellulose with the SPIn Lab',
    thumb: '/images/research/spin.jpg',
    slides: ['/images/research/Poster.png'],
    ratio: 4 / 3,
    rotation: -2
  },
  {
    id: 'zircon',
    title: 'Zircon Encapsulation',
    subtitle: 'Jan 2026 - March 2026: Encapsulation of zircon nanoparticles with the Schuh Group',
    thumb: '/images/research/zircon.png',
    slides: ['/images/research/zircon.png'],
    ratio: 16 / 9,
    rotation: 1.5
  },
  {
    id: 'gm',
    title: 'Metallurgy at GM',
    subtitle: 'June 2026 - Sept 2026: Metallurgy and Materials Engineering at General Motors',
    thumb: '/images/research/GM.JPEG',
    slides: numbered('/images/research/GM/', 15),
    ratio: 16 / 9,
    rotation: -1
  }
];

// Board thumbnail. If the file can't be found, it says which path it tried.
const Thumb = ({ src, alt, style }) => {
  const [failed, setFailed] = useState(false);

  // If the path changes (e.g. you fixed it while the page is open), try loading again
  useEffect(() => {
    setFailed(false);
  }, [src]);

  return failed ? (
    <div
      style={{
        ...style,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        fontSize: '0.75rem',
        color: '#b91c1c',
        padding: '8px',
        boxSizing: 'border-box',
        wordBreak: 'break-all'
      }}
    >
      Couldn't load<br />{src}
    </div>
  ) : (
    <img src={src} alt={alt} style={style} loading="lazy" draggable={false} onError={() => setFailed(true)} />
  );
};

/* Popup image. The box is exactly the slide's shape (ratio) and as large as the screen allows,
   so a 16:9 slide fills the popup. Click to zoom in, move the mouse to pan, click again to zoom out. */
const ZoomImage = ({ src, alt, ratio = 16 / 9 }) => {
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState('50% 50%');
  const [failed, setFailed] = useState(false);

  const getOrigin = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    return `${x}% ${y}%`;
  };

  const handleClick = (e) => {
    e.stopPropagation();
    if (failed) return;
    if (!zoomed) setOrigin(getOrigin(e));
    setZoomed((z) => !z);
  };

  const handleMove = (e) => {
    if (zoomed) setOrigin(getOrigin(e));
  };

  return (
    <div
      onClick={handleClick}
      onMouseMove={handleMove}
      style={{
        width: `min(86vw, calc(86dvh * ${ratio}))`,
        aspectRatio: `${ratio}`,
        boxSizing: 'border-box',
        overflow: 'hidden',
        border: '6px solid white',
        borderRadius: '12px',
        boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
        backgroundColor: 'white',
        lineHeight: 0,
        cursor: failed ? 'default' : zoomed ? 'zoom-out' : 'zoom-in'
      }}
    >
      {failed ? (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '20px',
            boxSizing: 'border-box',
            color: '#b91c1c',
            fontSize: '0.95rem',
            lineHeight: 1.5,
            wordBreak: 'break-all'
          }}
        >
          Couldn't load<br />{src}
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          draggable={false}
          onError={() => setFailed(true)}
          style={{
            display: 'block',
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            transform: zoomed ? 'scale(2.5)' : 'scale(1)',
            transformOrigin: origin,
            transition: 'transform 0.2s ease'
          }}
        />
      )}
    </div>
  );
};

const ResearchPage = () => {
  const navigate = useNavigate();
  const [active, setActive] = useState(null);
  const [slideIndex, setSlideIndex] = useState(0);

  const openStation = (station) => {
    setSlideIndex(0);
    setActive(station);
  };

  const closeViewer = () => setActive(null);

  const nextSlide = () => setSlideIndex((i) => (i + 1) % active.slides.length);
  const prevSlide = () => setSlideIndex((i) => (i - 1 + active.slides.length) % active.slides.length);

  // Keyboard controls: Esc closes, arrows flip slides
  useEffect(() => {
    if (!active) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeViewer();
      if (active.slides.length > 1 && e.key === 'ArrowRight') nextSlide();
      if (active.slides.length > 1 && e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  const roundButton = {
    background: 'white',
    border: `2px solid ${INK}`,
    borderRadius: '50%',
    padding: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
    zIndex: 3001
  };

  const styles = {
    container: {
      minHeight: '100vh',
      width: '100%',
      background: '#f7f5f0',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      boxSizing: 'border-box',
      padding: '0 20px 60px',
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
    title: {
      color: 'black',
      fontSize: 'calc(1rem + 2vw)',
      fontWeight: 300,
      textAlign: 'center',
      margin: '60px 0 8px'
    },
    subtitle: { color: '#6b7280', fontSize: '1rem', marginBottom: '50px' },
    wall: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      alignItems: 'flex-start',
      gap: '40px',
      width: '100%',
      maxWidth: '1100px'
    },
    board: {
      position: 'relative',
      width: '300px',
      background: 'white',
      border: '1px solid #ddd',
      boxShadow: '0 6px 16px rgba(0,0,0,0.12)',
      cursor: 'pointer',
      transition: 'transform 0.25s ease, box-shadow 0.25s ease',
      display: 'flex',
      flexDirection: 'column',
      padding: '24px',
      boxSizing: 'border-box'
    },
    pin: {
      position: 'absolute',
      top: '-8px',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '16px',
      height: '16px',
      borderRadius: '50%',
      background: '#e05a47',
      boxShadow: '0 2px 4px rgba(0,0,0,0.3)'
    },
    thumb: {
      width: '100%',
      display: 'block',
      boxSizing: 'border-box',
      objectFit: 'cover',
      objectPosition: 'top',
      background: '#f3f3f3',
      border: '1px solid #eee',
      marginBottom: '16px'
    },
    boardTitle: { color: 'black', fontSize: '1.4rem', fontWeight: 500, margin: '0 0 6px' },
    boardSubtitle: { color: '#6b7280', fontSize: '0.95rem', margin: 0 },
    boardHint: { color: '#9ca3af', fontSize: '0.8rem', marginTop: '16px' },
    overlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100dvh',
      backgroundColor: 'rgba(128, 128, 128, 0.7)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 3000
    },
    closeButton: {
      ...roundButton,
      position: 'fixed',
      top: '24px',
      right: '24px',
      width: '40px',
      height: '40px'
    },
    arrowButton: {
      ...roundButton,
      position: 'fixed',
      top: '50%',
      transform: 'translateY(-50%)',
      width: 'clamp(36px, 4vw, 52px)',
      height: 'clamp(36px, 4vw, 52px)'
    },
    counter: {
      position: 'fixed',
      bottom: '14px',
      left: '50%',
      transform: 'translateX(-50%)',
      background: 'rgba(255,255,255,0.92)',
      color: INK,
      fontWeight: 700,
      fontSize: '0.9rem',
      padding: '4px 14px',
      borderRadius: '999px',
      zIndex: 3001
    }
  };

  return (
    <div style={styles.container}>
      <style>{`
        button.viewer-btn:focus, button.viewer-btn:focus-visible { outline: none; }
        button.viewer-btn:focus-visible { box-shadow: 0 0 0 3px white, 0 0 0 5px ${INK}; }
      `}</style>

      <button onClick={() => navigate('/')} style={styles.backButton}>
        ← Back
      </button>

      <h1 style={styles.title}>Previous Experience</h1>
      <p style={styles.subtitle}>Click a poster to take a closer look</p>

      <div style={styles.wall}>
        {stations.map((s) => (
          <div
            key={s.id}
            style={{ ...styles.board, transform: `rotate(${s.rotation}deg)` }}
            onClick={() => openStation(s)}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'rotate(0deg) scale(1.04)';
              e.currentTarget.style.boxShadow = '0 12px 28px rgba(0,0,0,0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = `rotate(${s.rotation}deg)`;
              e.currentTarget.style.boxShadow = '0 6px 16px rgba(0,0,0,0.12)';
            }}
          >
            <div style={styles.pin}></div>
            <Thumb src={s.thumb} alt={`${s.title} preview`} style={{ ...styles.thumb, aspectRatio: `${s.ratio}` }} />
            <h2 style={styles.boardTitle}>{s.title}</h2>
            <p style={styles.boardSubtitle}>{s.subtitle}</p>
            <p style={styles.boardHint}>{s.slides.length > 1 ? 'View slideshow →' : 'View poster →'}</p>
          </div>
        ))}
      </div>

      {active && (
        <div style={styles.overlay} onClick={closeViewer}>
          <button
            className="viewer-btn"
            aria-label="Close"
            style={styles.closeButton}
            onClick={(e) => {
              e.stopPropagation();
              closeViewer();
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 3 L13 13 M13 3 L3 13" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </button>

          <ZoomImage
            key={`${active.id}-${slideIndex}`}
            src={active.slides[slideIndex]}
            alt={`${active.title} ${slideIndex + 1}`}
            ratio={active.ratio}
          />

          {active.slides.length > 1 && (
            <>
              <button
                className="viewer-btn"
                aria-label="Previous slide"
                style={{ ...styles.arrowButton, left: '1.5vw' }}
                onClick={(e) => {
                  e.stopPropagation();
                  prevSlide();
                }}
              >
                <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
                  <path d="M14 4 L7 11 L14 18" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <button
                className="viewer-btn"
                aria-label="Next slide"
                style={{ ...styles.arrowButton, right: '1.5vw' }}
                onClick={(e) => {
                  e.stopPropagation();
                  nextSlide();
                }}
              >
                <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
                  <path d="M8 4 L15 11 L8 18" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <div style={styles.counter}>{slideIndex + 1} / {active.slides.length}</div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default ResearchPage;