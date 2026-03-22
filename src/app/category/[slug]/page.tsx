import { Suspense } from 'react';
import ProductCard from '../../../components/ProductCard';
import Navigation from '../../../components/Navigation';
import SearchBar from '../../../components/SearchBar';
import CategoryFilter from '../../../components/CategoryFilter';
import { DUMMY_PRODUCTS, POPULAR_CATEGORIES } from '../../../lib/dummy-data';
import Link from 'next/link';
import { ArrowLeft, Package } from 'lucide-react';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const categoryName = decodeURIComponent(params.slug);
  const displayName = categoryName.charAt(0).toUpperCase() + categoryName.slice(1);
  
  return {
    title: `Buy Organic ${displayName} Online | Fresh from Farmers`,
    description: `Browse and buy fresh organic ${displayName.toLowerCase()} directly from farmers. 100% natural, chemical-free products delivered to your home.`,
    keywords: `organic ${displayName.toLowerCase()}, buy ${displayName.toLowerCase()}, fresh ${displayName.toLowerCase()}, natural farming`,
  };
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const categorySlug = decodeURIComponent(params.slug);
  const categoryName = categorySlug.charAt(0).toUpperCase() + categorySlug.slice(1);
  
  const category = POPULAR_CATEGORIES.find(
    c => c.id.toLowerCase() === categorySlug.toLowerCase()
  );

  const products = DUMMY_PRODUCTS.filter(
    p => p.category?.toLowerCase().replace(/[\s&]+/g, '-') === categorySlug.toLowerCase() ||
         p.category?.toLowerCase() === categorySlug.toLowerCase()
  );

  const displayIcon = category?.icon || '📦';
  const displayName = category?.name || categoryName;

  return (
    <main className="container fade-in" style={{ paddingBottom: '4rem' }}>
      <header style={{ padding: '1rem 0' }}>
        <Link 
          href="/" 
          style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '6px',
            color: 'var(--primary-green)', 
            textDecoration: 'none', 
            fontSize: '0.85rem', 
            fontWeight: 600, 
            marginBottom: '1rem'
          }}
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>
        
        <div style={{ 
          background: 'linear-gradient(135deg, var(--primary-green), var(--secondary-green))',
          padding: '2rem 1.5rem', 
          borderRadius: '16px', 
          color: 'white', 
          marginBottom: '1.5rem',
          textAlign: 'center'
        }}>
          <span style={{ fontSize: '3rem', display: 'block', marginBottom: '0.5rem' }}>
            {displayIcon}
          </span>
          <h1 style={{ 
            fontSize: '1.75rem', 
            margin: 0, 
            color: 'white',
            fontFamily: 'Outfit, sans-serif'
          }}>
            Organic {displayName}
          </h1>
          <p style={{ 
            fontSize: '0.9rem', 
            opacity: 0.9, 
            margin: '0.5rem 0 0',
            color: 'white'
          }}>
            Fresh from local farmers • 100% Natural
          </p>
        </div>
      </header>

      <Suspense fallback={<div style={{ height: '50px', background: '#f5f5f5', borderRadius: '8px' }} />}>
        <SearchBar />
      </Suspense>

      <Suspense fallback={<div style={{ height: '50px', background: '#f5f5f5', borderRadius: '8px' }} />}>
        <CategoryFilter />
      </Suspense>

      <section>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '1rem'
        }}>
          <h2 style={{ fontSize: '1.1rem', margin: 0 }}>
            {products.length} Product{products.length !== 1 ? 's' : ''} Found
          </h2>
        </div>

        {products.length > 0 ? (
          <div style={{ display: 'grid', gap: '1rem' }}>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div style={{ 
            textAlign: 'center', 
            padding: '3rem 1rem', 
            background: 'white',
            borderRadius: '16px', 
            border: '1px solid #eee'
          }}>
            <Package size={48} color="#cbd5e1" style={{ marginBottom: '1rem' }} />
            <p style={{ color: '#64748b', marginBottom: '1rem', fontSize: '1rem' }}>
              No products found in this category yet.
            </p>
            <Link 
              href="/" 
              style={{ 
                color: 'var(--primary-green)', 
                fontWeight: 600, 
                textDecoration: 'none',
                fontSize: '0.9rem'
              }}
            >
              Browse all products →
            </Link>
          </div>
        )}
      </section>

      {/* Other Categories */}
      <section style={{ marginTop: '2rem' }}>
        <h2 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Other Categories</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {POPULAR_CATEGORIES
            .filter(c => c.id.toLowerCase() !== categorySlug.toLowerCase())
            .slice(0, 6)
            .map((cat) => (
              <Link 
                key={cat.id} 
                href={`/category/${encodeURIComponent(cat.id.toLowerCase())}`}
                style={{ 
                  textDecoration: 'none',
                  background: 'white', 
                  padding: '8px 14px', 
                  borderRadius: '20px',
                  border: '1px solid #ddd', 
                  fontSize: '0.8rem', 
                  color: '#555'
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
