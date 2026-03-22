import { Suspense } from 'react';
import ProductCard from '../../components/ProductCard';
import Navigation from '../../components/Navigation';
import SearchBar from '../../components/SearchBar';
import CategoryFilter from '../../components/CategoryFilter';
import { DUMMY_PRODUCTS, POPULAR_CATEGORIES } from '../../lib/dummy-data';
import Link from 'next/link';
import { Filter } from 'lucide-react';

export const metadata = {
  title: 'Buy Organic Products Online in India | Fresh from Farmers',
  description: 'Browse and buy organic vegetables, fruits, dairy, spices and more directly from farmers. 100% natural, fresh and chemical-free products.',
  keywords: 'buy organic products, organic vegetables, fresh fruits, organic dairy, natural farming India',
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { q?: string; category?: string };
}) {
  const query = searchParams.q;
  const category = searchParams.category;

  const products = DUMMY_PRODUCTS.filter(p => 
    (!query || p.name.toLowerCase().includes(query.toLowerCase())) &&
    (!category || category === 'all' || p.category.toLowerCase() === category.toLowerCase())
  );

  return (
    <main className="container fade-in" style={{ paddingBottom: '4rem' }}>
      <header style={{ padding: '1rem 0' }}>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>All Products</h1>
        <p style={{ color: '#666', fontSize: '0.85rem' }}>
          {products.length} organic products from trusted farmers
        </p>
      </header>

      <Suspense fallback={<div style={{ height: '60px', background: '#f5f5f5', borderRadius: '8px' }} />}>
        <SearchBar />
      </Suspense>
      
      <div style={{ padding: '0 1rem', marginTop: '1rem' }}>
        <Suspense fallback={<div style={{ height: '50px', background: '#f5f5f5', borderRadius: '8px' }} />}>
          <CategoryFilter />
        </Suspense>
      </div>

      {(query || category) && (
        <div style={{ 
          display: 'flex', alignItems: 'center', gap: '8px', 
          padding: '0.75rem 1rem', background: '#f0fdf4',
          borderRadius: '8px', margin: '1rem 0'
        }}>
          <Filter size={16} color="var(--primary-green)" />
          <span style={{ fontSize: '0.85rem', color: '#333' }}>
            Filters: {query && `"${query}"`} {category && category !== 'all' && category}
          </span>
          <Link href="/products" style={{ 
            fontSize: '0.8rem', color: 'var(--primary-green)', 
            textDecoration: 'none', fontWeight: 600, marginLeft: 'auto'
          }}>
            Clear
          </Link>
        </div>
      )}

      <section>
        <div style={{ display: 'grid', gap: '1rem' }}>
          {products.length > 0 ? (
            products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div style={{ 
              textAlign: 'center', padding: '3rem', background: 'white',
              borderRadius: '12px', border: '1px solid #eee'
            }}>
              <p style={{ color: '#888', marginBottom: '1rem' }}>No products found.</p>
              <Link href="/" style={{ 
                color: 'var(--primary-green)', fontWeight: 600, textDecoration: 'none'
              }}>
                Browse all products
              </Link>
            </div>
          )}
        </div>
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Shop by Category</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {POPULAR_CATEGORIES.map((cat) => (
            <Link 
              key={cat.id} 
              href={`/products?category=${cat.id}`}
              style={{ 
                textDecoration: 'none',
                background: 'white', padding: '8px 14px', borderRadius: '20px',
                border: '1px solid #ddd', fontSize: '0.8rem', color: '#555'
              }}
            >
              {cat.icon} {cat.name}
            </Link>
          ))}
        </div>
      </section>

      <Navigation />
    </main>
  );
}
