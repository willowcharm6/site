import { useNavigate } from 'react-router-dom';

// Put your photos in public/images/photography/ and list them here.
// Replace this generated list with your real file names when ready.
const photos = Array.from({ length: 16 }, (_, i) => `/images/photography/photo${i + 1}.JPG`);

const GalleryPage = () => {
  const navigate = useNavigate();

  const styles = {
    page: {
      minHeight: '100vh',
      width: '100vw',
      background: 'black',
      boxSizing: 'border-box',
      padding: '0 0 60px',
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
      margin: '0',
      padding: '60px 0 30px'
    },
    // black lines come from the grid's black background showing through the gaps
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '3px',
      background: '#000',
      padding: '3px 0'
    },
    cell: { aspectRatio: '1 / 1', background: '#111', overflow: 'hidden' },
    img: { width: '100%', height: '100%', objectFit: 'cover', display: 'block' }
  };

  return (
    <div style={styles.page}>
      <style>{`
        html, body { scrollbar-width: none; -ms-overflow-style: none; }
        html::-webkit-scrollbar, body::-webkit-scrollbar { display: none; }
        @media (max-width: 600px) {
          .gallery-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>

      <button onClick={() => navigate('/media')} style={styles.backButton}>← Back</button>

      <div className="gallery-grid" style={styles.grid}>
        {photos.map((src) => (
          <div key={src} style={styles.cell}>
            <img
              src={src}
              alt=""
              style={styles.img}
              loading="lazy"
              onError={(e) => (e.currentTarget.style.visibility = 'hidden')}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default GalleryPage;