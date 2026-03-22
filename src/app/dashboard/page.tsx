import { createClient } from '../../lib/supabase-server';
import { Leaf, Package, Plus, LogOut, ArrowRight, User } from 'lucide-react';
import Link from 'next/link';
import Navigation from '../../components/Navigation';

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();

  if (!session) {
    return (
      <main className="container fade-in" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
        <User size={48} color="#888" style={{ marginBottom: '1rem' }} />
        <h1>Farmer Dashboard</h1>
        <p style={{ color: '#666', marginBottom: '2rem' }}>Login to manage your organic products.</p>
        <Link href="/login" className="btn-primary" style={{ display: 'inline-flex', width: 'auto' }}>
          Get Started
          <ArrowRight size={18} />
        </Link>
        <Navigation />
      </main>
    );
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', session.user.id)
    .single();

  const isFarmer = profile?.role === 'farmer';

  if (!isFarmer) {
    return (
      <main className="container fade-in" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
        <h1>Customer Account</h1>
        <p style={{ color: '#666' }}>Welcome, {profile?.full_name || 'Customer'}! Browse the marketplace to connect with farmers.</p>
        <Link href="/" className="btn-primary" style={{ marginTop: '2rem', display: 'inline-flex', width: 'auto' }}>Go to Marketplace</Link>
        <Navigation />
      </main>
    )
  }

  // Fetch farmer's products
  const { data: products } = await supabase
    .from('products')
    .select('*')
    .eq('farmer_id', session.user.id)
    .order('created_at', { ascending: false });

  return (
    <main className="container fade-in">
      <header style={{ padding: '2rem 1rem' }}>
        <h1 style={{ fontSize: '1.5rem' }}>Welcome, {profile?.full_name}</h1>
        <p style={{ color: '#666', fontSize: '0.9rem' }}>Farmer Dashboard • {profile?.location || 'Location not set'}</p>
      </header>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '0 1rem 1.5rem' }}>
        <h2 style={{ fontSize: '1.2rem' }}>Your Products</h2>
        <Link href="/dashboard/add" className="btn-primary" style={{ width: 'auto', padding: '8px 16px', fontSize: '0.9rem' }}>
          <Plus size={18} />
          Add New
        </Link>
      </div>

      <div style={{ padding: '0 1rem 4rem', display: 'grid', gap: '1rem' }}>
        {products && products.length > 0 ? (
          products.map((product) => (
            <div key={product.id} className="glass-card" style={{ padding: '1rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{ width: '60px', height: '60px', background: '#e8f5e9', borderRadius: '8px', overflow: 'hidden' }}>
                {product.image_url ? (
                  <img src={product.image_url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Package size={24} color="var(--primary-green)" />
                  </div>
                )}
              </div>
              <div style={{ flexGrow: 1 }}>
                <h3 style={{ fontSize: '1rem', marginBottom: '4px' }}>{product.name}</h3>
                <p style={{ fontSize: '0.85rem', color: '#666' }}>₹{product.price}/{product.unit}</p>
              </div>
              <span style={{ fontSize: '0.75rem', padding: '4px 8px', background: product.in_stock ? '#e8f5e9' : '#ffebee', color: product.in_stock ? '#2e7d32' : '#c62828', borderRadius: '8px', fontWeight: 600 }}>
                {product.in_stock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>
          ))
        ) : (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#888' }}>
            <Package size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
            <p>You haven't listed any products yet.</p>
          </div>
        )}
      </div>

      <Navigation />
    </main>
  );
}
