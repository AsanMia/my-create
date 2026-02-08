import React from 'react';
import { Link } from 'react-router-dom';

function PostCard({ post, isFavorite, toggleFavorite }) {
  return (
    <article 
      style={{
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '20px',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        position: 'relative',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        cursor: 'default',
        boxShadow: '0 10px 30px -15px rgba(0,0,0,0.3)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-10px)';
        e.currentTarget.style.boxShadow = '0 20px 40px -20px rgba(56, 189, 248, 0.3)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 10px 30px -15px rgba(0,0,0,0.3)';
      }}
    >
      {/* Post ID Badge */}
      <span style={{
        position: 'absolute',
        top: '-10px',
        left: '20px',
        background: 'linear-gradient(135deg, #38bdf8, #818cf8)',
        color: 'white',
        padding: '4px 12px',
        borderRadius: '10px',
        fontSize: '0.75rem',
        fontWeight: 'bold',
        boxShadow: '0 4px 10px rgba(56, 189, 248, 0.4)'
      }}>
        POST #{post.id}
      </span>

      {/* Favorite Button */}
      <button
        onClick={() => toggleFavorite(post.id)}
        style={{
          position: 'absolute',
          top: '15px',
          right: '15px',
          background: isFavorite ? 'rgba(255, 71, 87, 0.1)' : 'rgba(255, 255, 255, 0.05)',
          border: 'none',
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.2rem',
          cursor: 'pointer',
          color: isFavorite ? '#ff4757' : '#94a3b8',
          transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        }}
        title={isFavorite ? "Remove from favorites" : "Add to favorites"}
      >
        {isFavorite ? '❤️' : '🤍'}
      </button>

      <div style={{ flex: 1, marginTop: '10px' }}>
        <h3 style={{ 
          fontSize: '1.4rem', 
          fontWeight: '700',
          color: '#f8fafc',
          lineHeight: '1.3',
          marginBottom: '12px',
          textTransform: 'capitalize'
        }}>
          {post.title}
        </h3>
        <p style={{ 
          color: '#94a3b8', 
          fontSize: '0.95rem', 
          lineHeight: '1.6',
          display: '-webkit-box', 
          WebkitLineClamp: '3', 
          WebkitBoxOrient: 'vertical', 
          overflow: 'hidden' 
        }}>
          {post.body}
        </p>
      </div>
      
      <Link 
        to={`/posts/${post.id}`}
        style={{ 
          marginTop: '24px', 
          padding: '12px', 
          borderRadius: '12px',
          background: 'transparent',
          border: '1px solid #38bdf8',
          color: '#38bdf8',
          textDecoration: 'none',
          textAlign: 'center',
          fontWeight: '600',
          fontSize: '0.9rem',
          transition: 'all 0.3s ease'
        }}
        onMouseEnter={(e) => {
          e.target.style.background = '#38bdf8';
          e.target.style.color = '#fff';
        }}
        onMouseLeave={(e) => {
          e.target.style.background = 'transparent';
          e.target.style.color = '#38bdf8';
        }}
      >
        Read Full Story →
      </Link>
    </article>
  );
}

export default PostCard;