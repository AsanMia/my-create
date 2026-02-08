import { Link } from 'react-router-dom';

function Home() {
  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '85vh',
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',
    color: '#f8fafc',
    padding: '2rem'
  };

  const glowStyle = {
    position: 'absolute',
    width: '400px',
    height: '400px',
    background: 'radial-gradient(circle, rgba(56, 189, 248, 0.15) 0%, transparent 70%)',
    top: '10%',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: -1,
    filter: 'blur(60px)'
  };

  const heroTitleStyle = {
    fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
    fontWeight: '800',
    lineHeight: '1.1',
    letterSpacing: '-0.02em',
    marginBottom: '1.5rem'
  };

  const gradientText = {
    background: 'linear-gradient(135deg, #38bdf8 0%, #818cf8 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    display: 'block'
  };

  const cardStyle = {
    background: 'rgba(30, 41, 59, 0.5)',
    backdropFilter: 'blur(12px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '24px',
    padding: '2rem',
    transition: 'transform 0.3s ease, border-color 0.3s ease'
  };

  return (
    <div className="home-page" style={containerStyle}>
      <div style={glowStyle}></div>
      
      <div className="hero-content" style={{ maxWidth: '900px', zIndex: 1 }}>
        <h1 style={heroTitleStyle}>
          Empower Your Workflow with <br />
          <span style={gradientText}>Explorer Intelligence.</span>
        </h1>
        
        <p style={{ 
          fontSize: '1.2rem', 
          color: '#94a3b8', 
          marginBottom: '3rem',
          lineHeight: '1.8',
          maxWidth: '650px',
          marginRight: 'auto',
          marginLeft: 'auto'
        }}>
          Manage your daily todos and explore insightful articles through a 
          beautifully crafted interface designed for speed and clarity.
        </p>
        
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/todos" style={{
            padding: '1rem 2rem',
            background: '#38bdf8',
            color: '#0f172a',
            borderRadius: '12px',
            textDecoration: 'none',
            fontWeight: '700',
            fontSize: '1rem',
            boxShadow: '0 10px 20px -5px rgba(56, 189, 248, 0.4)'
          }}>
            Manage Tasks
          </Link>
          <Link to="/posts" style={{
            padding: '1rem 2rem',
            background: 'transparent',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '12px',
            textDecoration: 'none',
            fontWeight: '600',
            fontSize: '1rem',
            backdropFilter: 'blur(5px)'
          }}>
            Read Articles
          </Link>
        </div>
      </div>

      {/* Stats Section */}
      <div className="stats-grid" style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '1.5rem', 
        marginTop: '5rem',
        width: '100%',
        maxWidth: '1000px'
      }}>
        <div style={cardStyle}>
          <h3 style={{ fontSize: '2.5rem', fontWeight: '800', margin: '0 0 0.5rem 0', color: '#38bdf8' }}>200+</h3>
          <p style={{ color: '#64748b', margin: 0, fontWeight: '500', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.8rem' }}>Total Tasks</p>
        </div>
        <div style={cardStyle}>
          <h3 style={{ fontSize: '2.5rem', fontWeight: '800', margin: '0 0 0.5rem 0', color: '#818cf8' }}>100+</h3>
          <p style={{ color: '#64748b', margin: 0, fontWeight: '500', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.8rem' }}>Articles</p>
        </div>
        <div style={cardStyle}>
          <h3 style={{ fontSize: '2.5rem', fontWeight: '800', margin: '0 0 0.5rem 0', color: '#2dd4bf' }}>Fast</h3>
          <p style={{ color: '#64748b', margin: 0, fontWeight: '500', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.8rem' }}>Performance</p>
        </div>
      </div>
    </div>
  );
}

export default Home;