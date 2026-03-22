import { Suspense } from 'react';
import { Plus, Shield, Truck, RotateCcw, Headphones, ArrowRight, Star } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import Navigation from '../components/Navigation';
import { createClient } from '../lib/supabase-server';
import Link from 'next/link';
import { DUMMY_PRODUCTS, POPULAR_CATEGORIES, TRUST_BADGES, POPULAR_LOCATIONS } from '../lib/dummy-data';
import { BLOG_POSTS } from '../lib/blog-data';

export default async function Home({
  searchParams,
}: {
  searchParams: { q?: string; category?: string };
}) {
  const query = searchParams.q;
  const category = searchParams.category;
  const supabase = await createClient();

  let supabaseQuery = supabase
    .from('products')
    .select(`
      *,
      profiles (
        full_name,
        location,
        phone,
        is_approved
      )
    `)
    .eq('in_stock', true);

  if (query) {
    supabaseQuery = supabaseQuery.ilike('name', `%${query}%`);
  }

  if (category) {
    supabaseQuery = supabaseQuery.ilike('category', `%${category}%`);
  }

  const { data } = await supabaseQuery.order('created_at', { ascending: false });

  const dbProducts = data as Product[];
  const products = dbProducts && dbProducts.length > 0 ? dbProducts : DUMMY_PRODUCTS;
  const filteredProducts = query || category 
    ? products.filter(p => 
        (!query || p.name.toLowerCase().includes(query.toLowerCase())) &&
        (!category || category === 'all' || p.category.toLowerCase() === category.toLowerCase())
      )
    : products;

  const featuredProducts = products.slice(0, 4);
  const latestBlogPosts = BLOG_POSTS.slice(0, 3);

  return (
    <main className="container fade-in">
      {/* Header */}
      <header style={{ padding: '1rem 0 0.5rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>
          <span style={{ color: 'var(--primary-green)' }}>Organic</span> Farmer
        </h1>
        <p style={{ color: 'var(--secondary-green)', fontWeight: 500, fontSize: '0.85rem' }}>
          Farm Fresh • Direct From Farmers • 100% Natural
        </p>
      </header>

      {/* Hero Banner */}
      <div className="hero-banner">
        <div className="hero-content">
          <h2>Fresh from Farm to You</h2>
          <p>Connect directly with organic farmers across India</p>
          <Link href="/products" style={{ 
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'white', color: 'var(--primary-green)',
            padding: '10px 20px', borderRadius: '25px', marginTop: '1rem',
            textDecoration: 'none', fontWeight: 700, fontSize: '0.9rem'
          }}>
            Browse Products <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      <Suspense fallback={<div style={{ height: '50px', background: '#f5f5f5', borderRadius: '8px', margin: '0 1rem' }} />}>
        <SearchBar />
      </Suspense>
      
      <div style={{ padding: '0 1rem' }}>
        <Suspense fallback={<div style={{ height: '50px', background: '#f5f5f5', borderRadius: '8px' }} />}>
          <CategoryFilter />
        </Suspense>
      </div>

      {/* Trust Badges */}
      <section style={{ marginTop: '1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem' }}>
          {TRUST_BADGES.map((badge, i) => (
            <div key={i} style={{ 
              background: 'white', padding: '0.75rem 0.5rem', borderRadius: '10px', 
              textAlign: 'center', border: '1px solid #eee', fontSize: '0.7rem'
            }}>
              <span style={{ fontSize: '1.25rem' }}>{badge.icon}</span>
              <p style={{ fontWeight: 700, margin: '4px 0 0', color: '#333', fontSize: '0.7rem' }}>{badge.title}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section style={{ marginTop: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.1rem', margin: 0 }}>Categories</h2>
          <Link href="/categories" style={{ color: 'var(--primary-green)', fontSize: '0.85rem', textDecoration: 'none', fontWeight: 600 }}>
            View All
          </Link>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
          {POPULAR_CATEGORIES.slice(0, 6).map((cat) => (
            <Link 
              key={cat.id} 
              href={`/?category=${cat.id}`}
              style={{ 
                textDecoration: 'none', minWidth: '90px', textAlign: 'center',
                background: 'white', padding: '1rem 0.75rem', borderRadius: '12px',
                border: '1px solid #eee', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px'
              }}
            >
              <span style={{ fontSize: '1.5rem' }}>{cat.icon}</span>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#333' }}>{cat.name}</span>
              <span style={{ fontSize: '0.65rem', color: '#888' }}>{cat.count}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section style={{ marginTop: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '1.1rem', margin: 0 }}>Featured Products</h2>
            <p style={{ fontSize: '0.75rem', color: '#888', margin: '2px 0 0' }}>Fresh from trusted farmers</p>
          </div>
          <Link href="/products" style={{ color: 'var(--primary-green)', fontSize: '0.85rem', textDecoration: 'none', fontWeight: 600 }}>
            View All
          </Link>
        </div>
        
        <div style={{ display: 'grid', gap: '1rem' }}>
          {filteredProducts.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Location Search */}
      <section style={{ marginTop: '1.5rem' }}>
        <h2 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Shop by Location</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {POPULAR_LOCATIONS.slice(0, 8).map((loc, i) => (
            <Link 
              key={i} 
              href={`/location/${encodeURIComponent(loc)}`}
              style={{ 
                textDecoration: 'none',
                background: 'white', padding: '6px 14px', borderRadius: '20px',
                border: '1px solid #ddd', fontSize: '0.8rem', color: '#555'
              }}
            >
              {loc}
            </Link>
          ))}
        </div>
      </section>

      {/* All Products */}
      <section style={{ marginTop: '1.5rem' }}>
        <h2 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
          {query || category ? 'Search Results' : 'All Products'}
          <span style={{ fontSize: '0.85rem', color: '#888', fontWeight: 400, marginLeft: '8px' }}>
            ({filteredProducts.length} items)
          </span>
        </h2>
        
        <div style={{ display: 'grid', gap: '1rem' }}>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Blog Section */}
      <section style={{ marginTop: '2rem', paddingBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '1.1rem', margin: 0 }}>Latest from Blog</h2>
            <p style={{ fontSize: '0.75rem', color: '#888', margin: '2px 0 0' }}>Tips & guides for organic farming</p>
          </div>
          <Link href="/blog" style={{ color: 'var(--primary-green)', fontSize: '0.85rem', textDecoration: 'none', fontWeight: 600 }}>
            Read All
          </Link>
        </div>

        <div style={{ display: 'grid', gap: '1rem' }}>
          {latestBlogPosts.map((post) => (
            <Link 
              key={post.id} 
              href={`/blog/${post.slug}`}
              style={{ textDecoration: 'none' }}
            >
              <div className="glass-card" style={{ 
                display: 'flex', gap: '1rem', padding: '1rem',
                background: 'white', border: '1px solid #eee', borderRadius: '12px'
              }}>
                <img 
                  src={post.imageUrl} 
                  alt={post.title}
                  style={{ width: '80px', height: '80px', borderRadius: '8px', objectFit: 'cover' }}
                />
                <div style={{ flex: 1 }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--primary-green)', fontWeight: 600 }}>{post.category}</span>
                  <h3 style={{ fontSize: '0.95rem', margin: '4px 0', color: '#333', lineHeight: '1.3' }}>{post.title}</h3>
                  <div style={{ display: 'flex', gap: '12px', fontSize: '0.75rem', color: '#888' }}>
                    <span>{post.author}</span>
                    <span>{post.readTime} min read</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ 
        marginTop: '1rem', padding: '2rem 1rem', 
        background: 'linear-gradient(135deg, var(--primary-green) 0%, var(--secondary-green) 100%)',
        borderRadius: '16px', textAlign: 'center', color: 'white', marginBottom: '2rem'
      }}>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'white' }}>Are You a Farmer?</h2>
        <p style={{ fontSize: '0.9rem', opacity: 0.9, marginBottom: '1rem' }}>
          List your organic products and connect with customers directly
        </p>
        <Link href="/signup?role=farmer" style={{ 
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          background: 'white', color: 'var(--primary-green)',
          padding: '12px 24px', borderRadius: '25px',
          textDecoration: 'none', fontWeight: 700, fontSize: '0.9rem'
        }}>
          <Plus size={18} /> Register as Farmer
        </Link>
      </section>

      <Navigation />
      <div style={{ height: '100px' }}></div>
    </main>
  );
}
