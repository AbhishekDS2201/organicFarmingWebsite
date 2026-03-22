import { createClient } from '../../../lib/supabase-server';
import Navigation from '../../../components/Navigation';
import { ArrowLeft, CheckCircle, MapPin, Package, ShieldCheck, Phone, MessageCircle, Leaf, Truck } from 'lucide-react';
import Link from 'next/link';
import ContactButtons from '../../../components/ContactButtons';

export default async function ProductDetailPage({ params }: { params: { id: string } }) {
  const supabase = await createClient();
  const { data: product } = await supabase
    .from('products')
    .select(`
      *,
      profiles (*)
    `)
    .eq('id', params.id)
    .single();

  if (!product) return <div className="container">Product not found</div>;

  const originalPrice = Math.round(product.price * 1.2);
  const discount = 20;

  return (
    <main className="container fade-in" style={{ maxWidth: '900px', paddingBottom: '6rem' }}>
      <header style={{ padding: '1rem 0' }}>
        <Link href="/" style={{ color: '#666', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.9rem' }}>
          <ArrowLeft size={16} /> Back to Products
        </Link>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '2rem', background: 'white', padding: '1.5rem', borderRadius: '16px', border: '1px solid #eee' }}>
        {/* Left: Product Images */}
        <div>
          <div style={{ position: 'relative' }}>
            <div style={{ width: '100%', aspectRatio: '1', border: '1px solid #eee', borderRadius: '12px', overflow: 'hidden', marginBottom: '1rem' }}>
              {product.image_url ? (
                <img src={product.image_url} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <div style={{ width: '100%', height: '100%', background: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Leaf size={64} color="#ccc" />
                </div>
              )}
            </div>
            <div className="badge-discount" style={{ top: '8px', right: '8px' }}>
              {discount}% OFF
            </div>
          </div>
          
          <div style={{ padding: '1rem', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <h4 style={{ margin: '0 0 10px 0', fontSize: '0.9rem', color: '#475569', fontWeight: 700 }}>Seller Details</h4>
            <p style={{ fontWeight: 700, margin: '0', fontSize: '1rem' }}>{product.profiles?.full_name}</p>
            <p style={{ fontSize: '0.85rem', color: '#64748b', margin: '4px 0', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <MapPin size={14} /> {product.profiles?.location}
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#16a34a', fontSize: '0.8rem', marginTop: '8px', fontWeight: 600 }}>
              <ShieldCheck size={14} /> Verified Organic Seller
            </div>
          </div>

          <div style={{ marginTop: '1rem', padding: '1rem', background: '#f0fdf4', borderRadius: '12px', border: '1px solid #bbf7d0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#16a34a', fontWeight: 600, fontSize: '0.85rem' }}>
              <CheckCircle size={16} /> Quality Guaranteed
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#16a34a', fontWeight: 600, fontSize: '0.85rem', marginTop: '8px' }}>
              <Truck size={16} /> Direct from Farm
            </div>
          </div>
        </div>

        {/* Right: Product Details & CTAs */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '0.5rem' }}>
            <span className="badge-organic"><Leaf size={12} /> Organic</span>
            <span className={`badge-stock ${!product.in_stock ? 'low' : ''}`}>
              {product.in_stock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>
          
          <h1 style={{ fontSize: '1.5rem', color: '#1e293b', marginBottom: '0.5rem' }}>{product.name}</h1>
          
          <span style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '1rem' }}>{product.category}</span>
          
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', marginBottom: '1.5rem' }}>
            <span style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary-green)' }}>₹{product.price}</span>
            <span style={{ fontSize: '1rem', color: '#94a3b8', textDecoration: 'line-through' }}>₹{originalPrice}</span>
            <span style={{ fontSize: '0.85rem', color: '#64748b' }}>/ {product.unit}</span>
          </div>

          <div style={{ marginBottom: '1.5rem', padding: '1rem', background: '#fef3c7', borderRadius: '10px' }}>
            <p style={{ fontSize: '0.85rem', color: '#92400e', fontWeight: 600, margin: 0 }}>
              Get the best price by contacting the seller directly!
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
             <h3 style={{ fontSize: '1rem', borderBottom: '1px solid #eee', paddingBottom: '8px', marginBottom: '12px' }}>Product Details</h3>
             <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
               <tbody>
                  <tr><td style={{ padding: '8px 0', color: '#64748b', width: '40%' }}>Category</td><td style={{ fontWeight: 600 }}>{product.category}</td></tr>
                  <tr><td style={{ padding: '8px 0', color: '#64748b' }}>Farming Type</td><td>{product.profiles?.farming_type || 'Natural / Organic'}</td></tr>
                  <tr><td style={{ padding: '8px 0', color: '#64748b' }}>Stock</td><td>{product.in_stock ? 'Available' : 'Pre-order'}</td></tr>
                  <tr><td style={{ padding: '8px 0', color: '#64748b' }}>Unit</td><td>{product.unit}</td></tr>
               </tbody>
             </table>
          </div>

          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
             <p style={{ fontSize: '0.9rem', color: '#333', fontWeight: 600 }}>Enquire about this product</p>
             <ContactButtons 
               farmerId={product.farmer_id} 
               phone={product.profiles?.phone || ''} 
               farmerName={product.profiles?.full_name || ''} 
             />
          </div>
        </div>
      </div>

      <div style={{ marginTop: '1.5rem', padding: '1.5rem', background: 'white', borderRadius: '12px', border: '1px solid #eee' }}>
         <h2 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Product Description</h2>
         <p style={{ color: '#475569', lineHeight: '1.8', fontSize: '0.95rem' }}>{product.description || 'Fresh organic product directly from the farm. Contact the seller for more details about this product.'}</p>
      </div>

      <Navigation />
    </main>
  );
}
