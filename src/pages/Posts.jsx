import { useEffect, useState } from 'react';
import PostCard from '../components/PostCard';

function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false); // New Filter State
  
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favoritePosts');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((response) => {
        if (!response.ok) throw new Error('Network response was not ok');
        return response.json();
      })
      .then((data) => {
        setPosts(data.slice(0, 16)); // 16 ta post grid-er jonno perfect
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const toggleFavorite = (postId) => {
    const updatedFavorites = favorites.includes(postId)
      ? favorites.filter(id => id !== postId)
      : [...favorites, postId];
    
    setFavorites(updatedFavorites);
    localStorage.setItem('favoritePosts', JSON.stringify(updatedFavorites));
  };

  const filteredPosts = posts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFavorite = showOnlyFavorites ? favorites.includes(post.id) : true;
    return matchesSearch && matchesFavorite;
  });

  if (loading) return <div style={{ color: '#94a3b8', textAlign: 'center', padding: '10rem' }}>Loading Articles...</div>;

  return (
    <div className="posts-page" style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      
      {/* Header & Controls */}
      <div style={{ marginBottom: '4rem' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#f8fafc', marginBottom: '0.5rem' }}>
          Insights <span style={{ color: '#38bdf8' }}>&</span> News
        </h2>
        <p style={{ color: '#64748b', fontSize: '1.1rem', marginBottom: '2.5rem' }}>Curated articles for the curious minds.</p>

        <div style={{ 
          display: 'flex', 
          gap: '1rem', 
          flexWrap: 'wrap', 
          background: 'rgba(30, 41, 59, 0.4)', 
          padding: '1rem', 
          borderRadius: '20px',
          alignItems: 'center'
        }}>
          {/* Search Bar */}
          <div style={{ flex: 1, minWidth: '250px', position: 'relative' }}>
            <input
              type="text"
              placeholder="Search by title..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 20px',
                borderRadius: '12px',
                border: '1px solid rgba(255,255,255,0.1)',
                background: '#0f172a',
                color: '#fff',
                outline: 'none',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {/* Filter Toggle */}
          <button 
            onClick={() => setShowOnlyFavorites(!showOnlyFavorites)}
            style={{
              padding: '12px 24px',
              borderRadius: '12px',
              border: 'none',
              background: showOnlyFavorites ? '#ff4757' : 'rgba(255,255,255,0.05)',
              color: '#fff',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            {showOnlyFavorites ? '❤️ Favorites' : '🤍 All Posts'}
          </button>
        </div>
      </div>

      {/* Grid Layout */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', 
        gap: '2.5rem',
        paddingBottom: '4rem'
      }}>
        {filteredPosts.map((post) => (
          <PostCard 
            key={post.id} 
            post={post} 
            isFavorite={favorites.includes(post.id)}
            toggleFavorite={toggleFavorite}
          />
        ))}
      </div>

      {/* Empty State */}
      {filteredPosts.length === 0 && (
        <div style={{ 
          textAlign: 'center', 
          padding: '5rem', 
          background: 'rgba(255,255,255,0.02)', 
          borderRadius: '30px',
          border: '1px dashed rgba(255,255,255,0.1)'
        }}>
          <h3 style={{ color: '#94a3b8' }}>No articles found</h3>
          <p style={{ color: '#64748b' }}>Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}

export default Posts;