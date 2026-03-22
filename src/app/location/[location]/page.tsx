import ProductCard from '../../../components/ProductCard';
import Navigation from '../../../components/Navigation';
import { MapPin, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { DUMMY_PRODUCTS, POPULAR_LOCATIONS } from '../../../lib/dummy-data';

export async function generateStaticParams() {
  return POPULAR_LOCATIONS.map((loc) => ({
    location: encodeURIComponent(loc),
  }));
}

export async function generateMetadata({ params }: { params: { location: string } }) {
  const location = decodeURIComponent(params.location);
  const city = location.split(',')[0].trim();
  
  return {
    title: `Buy Organic Products in ${city} | Fresh from Local Farmers`,
    description: `Find organic vegetables, fruits, dairy and more from trusted farmers in ${city}. Direct from farm, 100% natural products.`,
    keywords: `organic ${city}, organic products ${city}, fresh vegetables ${city}, organic farming ${city}`,
    openGraph: {
      title: `Organic Products in ${city}`,
      description: `Buy fresh organic products directly from farmers in ${city}`,
    },
  };
}

export default function LocationPage({ params }: { params: { location: string } }) {
  const location = decodeURIComponent(params.location);
  const products = DUMMY_PRODUCTS.filter(
    p => p.profiles?.location?.toLowerCase().includes(location.split(',')[0].toLowerCase())
  );

  return (
    <main className="container fade-in" style={{ paddingBottom: '4rem' }}>
      <header style={{ padding: '1rem 0' }}>
        <Link href="/" style={{ 
          display: 'inline-flex', alignItems: 'center', gap: '6px',
          color: 'var(--primary-green)', textDecoration: 'none', 
          fontSize: '0.85rem', fontWeight: 600, marginBottom: '1rem'
        }}>
          <ArrowLeft size={16} />
          Back to Home
        </Link>
        
        <div style={{ 
          background: 'linear-gradient(135deg, var(--primary-green), var(--secondary-green))',
          padding: '1.5rem', borderRadius: '12px', color: 'white', marginBottom: '1.5rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.5rem' }}>
            <MapPin size={24} />
            <h1 style={{ fontSize: '1.5rem', margin: 0, color: 'white' }}>
              Organic Products in {location}
            </h1>
          </div>
          <p style={{ fontSize: '0.9rem', opacity: 0.9, margin: 0 }}>
            Fresh from local organic farmers
          </p>
        </div>
      </header>

      <section>
        <h2 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
          Available Products ({products.length})
        </h2>

        {products.length > 0 ? (
          <div style={{ display: 'grid', gap: '1rem' }}>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div style={{ 
            textAlign: 'center', padding: '3rem', background: 'white',
            borderRadius: '12px', border: '1px solid #eee'
          }}>
            <p style={{ color: '#888', marginBottom: '1rem' }}>
              No products found in this location yet.
            </p>
            <Link href="/" style={{ 
              color: 'var(--primary-green)', fontWeight: 600,
              textDecoration: 'none'
            }}>
              Browse all products
            </Link>
          </div>
        )}
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Other Locations</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {POPULAR_LOCATIONS.filter(loc => loc !== location).slice(0, 6).map((loc, i) => (
            <Link 
              key={i} 
              href={`/location/${encodeURIComponent(loc)}`}
              style={{ 
                textDecoration: 'none',
                background: 'white', padding: '8px 14px', borderRadius: '20px',
                border: '1px solid #ddd', fontSize: '0.8rem', color: '#555'
              }}
            >
              {loc}
            </Link>
          ))}
        </div>
      </section>

      <Navigation />
    </main>
  );
}
