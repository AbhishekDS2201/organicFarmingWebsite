import { ArrowRight, Clock, User } from 'lucide-react';
import Link from 'next/link';
import Navigation from '../../components/Navigation';
import { BLOG_POSTS, BLOG_CATEGORIES } from '../../lib/blog-data';

export const metadata = {
  title: 'Organic Farming Blog - Tips, Guides & Farming Methods | Organic Farmer',
  description: 'Read expert articles on organic farming in India. Learn about natural farming, kitchen gardening, soil health, pest control, and more.',
  keywords: 'organic farming blog, natural farming tips, kitchen garden, soil health, pest control India',
};

export default function BlogPage() {
  const featuredPost = BLOG_POSTS[0];
  const otherPosts = BLOG_POSTS.slice(1);

  return (
    <main className="container fade-in" style={{ paddingBottom: '4rem' }}>
      <header style={{ padding: '1.5rem 0' }}>
        <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Organic Farming Blog</h1>
        <p style={{ color: '#666', fontSize: '0.9rem' }}>Expert tips, guides & stories from the world of organic farming</p>
      </header>

      {/* Featured Post */}
      <Link href={`/blog/${featuredPost.slug}`} style={{ textDecoration: 'none' }}>
        <div style={{ 
          position: 'relative', borderRadius: '16px', overflow: 'hidden', marginBottom: '1.5rem',
          background: 'linear-gradient(135deg, rgba(45,90,39,0.9), rgba(74,124,68,0.9))'
        }}>
          <img 
            src={featuredPost.imageUrl} 
            alt={featuredPost.title}
            style={{ width: '100%', height: '200px', objectFit: 'cover', opacity: 0.6 }}
          />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.5rem', color: 'white' }}>
            <span style={{ 
              background: 'rgba(255,255,255,0.2)', padding: '4px 12px', borderRadius: '20px',
              fontSize: '0.75rem', fontWeight: 600
            }}>
              Featured
            </span>
            <h2 style={{ fontSize: '1.1rem', margin: '0.5rem 0', color: 'white' }}>{featuredPost.title}</h2>
            <p style={{ fontSize: '0.85rem', opacity: 0.9, marginBottom: '0.5rem' }}>{featuredPost.excerpt.slice(0, 100)}...</p>
            <div style={{ display: 'flex', gap: '12px', fontSize: '0.75rem', opacity: 0.8 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <User size={12} /> {featuredPost.author}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Clock size={12} /> {featuredPost.readTime} min read
              </span>
            </div>
          </div>
        </div>
      </Link>

      {/* Categories */}
      <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '1rem', marginBottom: '1rem' }}>
        {BLOG_CATEGORIES.map((cat) => (
          <span 
            key={cat.id}
            style={{ 
              whiteSpace: 'nowrap', padding: '8px 16px', borderRadius: '20px',
              background: cat.id === 'all' ? 'var(--primary-green)' : 'white',
              color: cat.id === 'all' ? 'white' : '#666',
              fontSize: '0.8rem', fontWeight: 600, border: '1px solid #eee'
            }}
          >
            {cat.name}
          </span>
        ))}
      </div>

      {/* All Posts */}
      <div style={{ display: 'grid', gap: '1.25rem' }}>
        {otherPosts.map((post) => (
          <Link key={post.id} href={`/blog/${post.slug}`} style={{ textDecoration: 'none' }}>
            <article className="glass-card" style={{ 
              display: 'flex', gap: '1rem', padding: '1.25rem',
              background: 'white', border: '1px solid #eee', borderRadius: '12px'
            }}>
              <img 
                src={post.imageUrl} 
                alt={post.title}
                style={{ width: '100px', height: '100px', borderRadius: '10px', objectFit: 'cover', flexShrink: 0 }}
              />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.7rem', color: 'var(--primary-green)', fontWeight: 600 }}>
                  {post.category}
                </span>
                <h2 style={{ fontSize: '1rem', margin: '4px 0', color: '#1e293b', lineHeight: '1.3' }}>
                  {post.title}
                </h2>
                <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '0', flex: 1, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {post.excerpt}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem' }}>
                  <span style={{ fontSize: '0.75rem', color: '#888' }}>{post.author}</span>
                  <span style={{ 
                    display: 'inline-flex', alignItems: 'center', gap: '4px',
                    color: 'var(--primary-green)', fontSize: '0.8rem', fontWeight: 600
                  }}>
                    Read <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </article>
          </Link>
        ))}
      </div>

      <Navigation />
    </main>
  );
}
