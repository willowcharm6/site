import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Swap in your real titles, blurbs, and file paths (everything lives under /public)
const stations = [
  {
    id: 'spin',
    title: 'Spin Research',
    subtitle: 'Freshman year poster',
    type: 'image',
    src: '/images/research/Poster.png',
    thumb: '/images/research/Poster.png',
    rotation: -2
  },
  {
    id: 'zircon',
    title: 'Zircon Encapsulation',
    subtitle: 'Research presentation',
    type: 'pdf',
    src: '/research/Zircon_Encapsulation.pdf',
    thumb: '/images/research/zircon-thumb.png',
    rotation: 1.5
  },
  {
    id: 'gm',
    title: 'Metallurgy at GM',
    subtitle: 'Work slideshow',
    type: 'slides',
    thumb: '/images/research/gm/thumb.png',
    slides: [
      '/images/research/gm/slide1.png',
      '/images/research/gm/slide2.png',
      '/images/research/gm/slide3.png'
    ],
    rotation: -1
  }
];

// Click to zoom in, move the mouse to pan, click again to zoom out
const ZoomImage = ({ src, alt, maxHeight = '82vh' }) => {
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState('50% 50%');

  const getOrigin = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    return `${x}% ${y}%`;
  };

  const handleClick = (e) => {
    e.stopPropagation();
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
        overflow: 'hidden',
        border: '6px solid white',
        borderRadius: '12px',
        boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
        backgroundColor: 'white',
        lineHeight: 0,
        cursor: zoomed ? 'zoom-out' : 'zoom-in'
      }}
    >
      <img
        src={src}
        alt={alt}
        draggable={false}
        style={{
          display: 'block',
          maxWidth: '85vw',
          maxHeight,
          objectFit: 'contain',
          transform: zoomed ? 'scale(2.5)' : 'scale(1)',
          transformOrigin: origin,
          transition: 'transform 0.2s ease'
        }}
      />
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

  const nextSlide = () =>
    setSlideIndex((i) => (i + 1) % active.slides.length);
  const prevSlide = () =>
    setSlideIndex((i) => (i - 1 + active.slides.length) % active.slides.length);

  // Keyboard controls: Esc closes, arrows flip slides
  useEffect(() => {
    if (!active) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeViewer();
      if (active.type === 'slides' && e.key === 'ArrowRight') nextSlide();
      if (active.type === 'slides' && e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  const styles = {
    container: {
      minHeight: '100vh',
      width: '100vw',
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
    subtitle: {
      color: '#6b7280',
      fontSize: '1rem',
      marginBottom: '50px'
    },
    wall: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: '40px',
      width: '100%',
      maxWidth: '1100px'
    },
    board: {
      position: 'relative',
      width: '300px',
      height: '380px',
      background: 'white',
      border: '1px solid #ddd',
      boxShadow: '0 6px 16px rgba(0,0,0,0.12)',
      cursor: 'pointer',
      transition: 'transform 0.25s ease, box-shadow 0.25s ease',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end',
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
      flex: 1,
      minHeight: 0,
      width: '100%',
      objectFit: 'cover',
      objectPosition: 'top',
      background: '#f3f3f3',
      border: '1px solid #eee',
      marginBottom: '16px'
    },
    boardTitle: {
      color: 'black',
      fontSize: '1.4rem',
      fontWeight: 500,
      margin: '0 0 6px'
    },
    boardSubtitle: {
      color: '#6b7280',
      fontSize: '0.95rem',
      margin: 0
    },
    boardHint: {
      color: '#9ca3af',
      fontSize: '0.8rem',
      marginTop: '16px'
    },
    overlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: 'rgba(128, 128, 128, 0.7)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 3000
    },
    closeButton: {
      position: 'absolute',
      top: '30px',
      right: '30px',
      background: 'white',
      border: 'none',
      borderRadius: '20%',
      width: '40px',
      height: '40px',
      color: 'black',
      fontSize: '28px',
      fontWeight: 'bold',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
      zIndex: 3001
    },
    viewerImage: {
      maxWidth: '85vw',
      maxHeight: '82vh',
      objectFit: 'contain',
      border: '6px solid white',
      borderRadius: '12px',
      boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
      backgroundColor: 'white'
    },
    viewerPdf: {
      width: '80vw',
      height: '85vh',
      border: '6px solid white',
      borderRadius: '12px',
      boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
      backgroundColor: 'white'
    },
    slideControls: {
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
      marginTop: '16px',
      color: 'white'
    },
    arrowButton: {
      background: 'white',
      border: 'none',
      borderRadius: '50%',
      width: '40px',
      height: '40px',
      fontSize: '20px',
      cursor: 'pointer'
    }
  };

  return (
    <div style={styles.container}>
      <button onClick={() => navigate('/')} style={styles.backButton}>
        ← Back
      </button>

      <h1 style={styles.title}>Research</h1>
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
            <img
              src={s.thumb}
              alt={`${s.title} preview`}
              style={styles.thumb}
              loading="lazy"
              draggable={false}
            />
            <h2 style={styles.boardTitle}>{s.title}</h2>
            <p style={styles.boardSubtitle}>{s.subtitle}</p>
            <p style={styles.boardHint}>
              {s.type === 'slides' ? 'View slideshow →' : s.type === 'pdf' ? 'View presentation →' : 'View poster →'}
            </p>
          </div>
        ))}
      </div>

      {active && (
        <div style={styles.overlay} onClick={closeViewer}>
          <button
            style={styles.closeButton}
            onClick={(e) => {
              e.stopPropagation();
              closeViewer();
            }}
          >
            &times;
          </button>

          {active.type === 'image' && (
            <ZoomImage key={active.id} src={active.src} alt={active.title} />
          )}

          {active.type === 'pdf' && (
            <iframe
              src={active.src}
              title={active.title}
              style={styles.viewerPdf}
              onClick={(e) => e.stopPropagation()}
            />
          )}

          {active.type === 'slides' && (
            <div
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
              onClick={(e) => e.stopPropagation()}
            >
              <ZoomImage
                key={slideIndex}
                src={active.slides[slideIndex]}
                alt={`${active.title} slide ${slideIndex + 1}`}
                maxHeight="75vh"
              />
              <div style={styles.slideControls}>
                <button style={styles.arrowButton} onClick={prevSlide}>←</button>
                <span>{slideIndex + 1} / {active.slides.length}</span>
                <button style={styles.arrowButton} onClick={nextSlide}>→</button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ResearchPage;