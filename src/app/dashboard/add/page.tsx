'use client';

import { useRouter } from 'next/navigation';
import { addProduct } from '../../../lib/actions';
import { useState, useEffect } from 'react';
import { createClient } from '../../../lib/supabase-client';
import { ArrowLeft, Save, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function AddProductPage() {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [session, setSession] = useState<any>(null);
  const [isFarmer, setIsFarmer] = useState(false);

  useEffect(() => {
    async function checkAuth() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push('/login?next=/dashboard/add');
        return;
      }
      
      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', session.user.id)
        .single();
      
      if (profile?.role !== 'farmer') {
         setIsFarmer(false);
      } else {
         setIsFarmer(true);
         setSession(session);
      }
    }
    checkAuth();
  }, [router, supabase]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    if (!session) return;
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    formData.append('farmerId', session.user.id);

    try {
      await addProduct(formData);
      router.push('/dashboard');
    } catch (err) {
      alert('Failed to add product. Check console.');
    } finally {
      setLoading(false);
    }
  }

  if (!isFarmer && !loading) {
     return (
       <main className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
         <AlertCircle size={48} color="red" style={{ marginBottom: '1rem' }} />
         <h1>Access Denied</h1>
         <p>You must be registered as a Farmer to list products.</p>
         <Link href="/" className="btn-primary" style={{ marginTop: '2rem' }}>Back Home</Link>
       </main>
     )
  }

  return (
    <main className="container fade-in">
      <Link href="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--primary-green)', marginBottom: '1.5rem', textDecoration: 'none', fontSize: '0.9rem' }}>
        <ArrowLeft size={16} />
        Back to Dashboard
      </Link>

      <h1 style={{ marginBottom: '1.5rem' }}>Add New Product</h1>

      <form onSubmit={handleSubmit} className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem', fontWeight: 600 }}>Product Name *</label>
          <input name="name" type="text" required placeholder="e.g. Organic Tomatoes" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem', fontWeight: 600 }}>Price (₹) *</label>
            <input name="price" type="number" required placeholder="60" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem', fontWeight: 600 }}>Unit *</label>
            <select name="unit" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', background: 'white' }}>
              <option value="kg">per kg</option>
              <option value="bunch">per bunch</option>
              <option value="piece">per piece</option>
              <option value="liter">per liter</option>
            </select>
          </div>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem', fontWeight: 600 }}>Category</label>
          <input name="category" type="text" placeholder="e.g. Vegetables" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }} />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem', fontWeight: 600 }}>Description</label>
          <textarea name="description" rows={4} placeholder="Describe how it's grown..." style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', fontFamily: 'inherit' }}></textarea>
        </div>

        <button type="submit" disabled={loading} className="btn-primary" style={{ marginTop: '1rem' }}>
          <Save size={18} />
          {loading ? 'Saving...' : 'Save Product'}
        </button>
      </form>
    </main>
  );
}
