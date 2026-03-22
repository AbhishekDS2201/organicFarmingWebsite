import Navigation from '../../../components/Navigation';
import { ArrowLeft, User, Calendar, Clock, Tag, Share2 } from 'lucide-react';
import Link from 'next/link';
import { BLOG_POSTS } from '../../../lib/blog-data';

export async function generateMetadata({ params }: { params: { id: string } }) {
  const post = BLOG_POSTS.find(p => p.slug === params.id);
  if (!post) return { title: 'Post Not Found' };
  
  return {
    title: `${post.title} | Organic Farmer Blog`,
    description: post.excerpt,
    keywords: post.tags.join(', '),
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.imageUrl],
    },
  };
}

export default function BlogPostPage({ params }: { params: { id: string } }) {
  const post = BLOG_POSTS.find(p => p.slug === params.id);
  const relatedPosts = BLOG_POSTS.filter(p => p.slug !== params.id && p.category === post?.category).slice(0, 2);

  if (!post) {
    return (
      <main className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Article Not Found</h1>
        <p style={{ color: '#666', marginBottom: '1.5rem' }}>The article you're looking for doesn't exist.</p>
        <Link href="/blog" className="btn-primary" style={{ display: 'inline-flex', textDecoration: 'none' }}>
          Back to Blog
        </Link>
      </main>
    );
  }

  const contentParagraphs = post.content.trim().split('\n\n').filter(p => p.trim());

  return (
    <main className="container fade-in" style={{ paddingBottom: '6rem' }}>
      <header style={{ padding: '1rem 0' }}>
        <Link href="/blog" style={{ 
          display: 'inline-flex', alignItems: 'center', gap: '6px', 
          color: 'var(--primary-green)', textDecoration: 'none', 
          fontSize: '0.85rem', fontWeight: 600, marginBottom: '1rem'
        }}>
          <ArrowLeft size={16} />
          Back to Blog
        </Link>
      </header>

      <div style={{ borderRadius: '16px', overflow: 'hidden', marginBottom: '1.5rem' }}>
        <img 
          src={post.imageUrl} 
          alt={post.title}
          style={{ width: '100%', height: '200px', objectFit: 'cover' }}
        />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
          <span style={{ 
            background: 'var(--primary-green)', color: 'white',
            padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600
          }}>
            {post.category}
          </span>
          {post.tags.slice(0, 3).map(tag => (
            <span key={tag} style={{ 
              background: '#f1f5f9', color: '#64748b',
              padding: '4px 10px', borderRadius: '20px', fontSize: '0.7rem'
            }}>
              #{tag}
            </span>
          ))}
        </div>
        
        <h1 style={{ fontSize: '1.5rem', lineHeight: '1.3', marginBottom: '1rem' }}>{post.title}</h1>
        
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', color: '#64748b', fontSize: '0.85rem', marginBottom: '1rem' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <User size={16} /> {post.author}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {post.authorRole}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Calendar size={16} /> {post.date}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Clock size={16} /> {post.readTime} min read
          </span>
        </div>
      </div>

      <article style={{ marginTop: '1.5rem' }}>
        {contentParagraphs.map((paragraph, index) => {
          if (paragraph.startsWith('## ')) {
            return (
              <h2 key={index} style={{ 
                fontSize: '1.25rem', marginTop: '1.5rem', marginBottom: '0.75rem',
                color: 'var(--primary-green)'
              }}>
                {paragraph.replace('## ', '')}
              </h2>
            );
          }
          if (paragraph.startsWith('### ')) {
            return (
              <h3 key={index} style={{ 
                fontSize: '1.1rem', marginTop: '1.25rem', marginBottom: '0.5rem',
                color: '#333'
              }}>
                {paragraph.replace('### ', '')}
              </h3>
            );
          }
          if (paragraph.startsWith('- ')) {
            const items = paragraph.split('\n').filter(l => l.trim());
            return (
              <ul key={index} style={{ marginLeft: '1rem', marginBottom: '1rem', lineHeight: '1.8' }}>
                {items.map((item, i) => (
                  <li key={i}>{item.replace('- ', '')}</li>
                ))}
              </ul>
            );
          }
          if (paragraph.startsWith('1. ')) {
            const items = paragraph.split('\n').filter(l => l.trim());
            return (
              <ol key={index} style={{ marginLeft: '1rem', marginBottom: '1rem', lineHeight: '1.8' }}>
                {items.map((item, i) => (
                  <li key={i}>{item.replace(/^\d+\. /, '')}</li>
                ))}
              </ol>
            );
          }
          if (paragraph.match(/^\d+\*\*/)) {
            return (
              <p key={index} style={{ lineHeight: '1.8', marginBottom: '1rem', color: '#444' }}>
                {paragraph}
              </p>
            );
          }
          return (
            <p key={index} style={{ lineHeight: '1.8', marginBottom: '1rem', color: '#444' }}>
              {paragraph}
            </p>
          );
        })}
      </article>

      <div style={{ 
        marginTop: '2rem', padding: '1.5rem', background: '#f8fafc', 
        borderRadius: '12px', textAlign: 'center'
      }}>
        <p style={{ fontWeight: 600, marginBottom: '0.75rem' }}>Share this article</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <a 
            href={`https://wa.me/?text=${encodeURIComponent(post.title + ' - Read more at Organic Farmer')}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ 
              background: '#25D366', color: 'white', padding: '10px 20px',
              borderRadius: '8px', textDecoration: 'none', fontWeight: 600, fontSize: '0.85rem'
            }}
          >
            WhatsApp
          </a>
          <a 
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ 
              background: '#1DA1F2', color: 'white', padding: '10px 20px',
              borderRadius: '8px', textDecoration: 'none', fontWeight: 600, fontSize: '0.85rem'
            }}
          >
            Twitter
          </a>
        </div>
      </div>

      {relatedPosts.length > 0 && (
        <section style={{ marginTop: '2rem' }}>
          <h2 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Related Articles</h2>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {relatedPosts.map((related) => (
              <Link key={related.id} href={`/blog/${related.slug}`} style={{ textDecoration: 'none' }}>
                <div style={{ 
                  display: 'flex', gap: '1rem', padding: '1rem', 
                  background: 'white', border: '1px solid #eee', borderRadius: '12px'
                }}>
                  <img 
                    src={related.imageUrl} 
                    alt={related.title}
                    style={{ width: '80px', height: '80px', borderRadius: '8px', objectFit: 'cover' }}
                  />
                  <div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--primary-green)', fontWeight: 600 }}>{related.category}</span>
                    <h3 style={{ fontSize: '0.9rem', margin: '4px 0', color: '#333' }}>{related.title}</h3>
                    <span style={{ fontSize: '0.75rem', color: '#888' }}>{related.readTime} min read</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <Navigation />
    </main>
  );
}
