'use client';

import { useState } from 'react';
import { createClient } from '../lib/supabase-client';
import { useRouter } from 'next/navigation';
import { LogIn, UserPlus } from 'lucide-react';

export default function AuthForm({ type }: { type: 'login' | 'signup' }) {
  const router = useRouter();
  const supabase = createClient();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState<'farmer' | 'customer'>('customer');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleAuth(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (type === 'signup') {
        const { error: signUpError, data } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
              role: role,
            },
          },
        });
        if (signUpError) throw signUpError;
        alert('Verification email sent! Check your inbox.');
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) throw signInError;
        router.push('/');
        router.refresh();
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleAuth} className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%', maxWidth: '400px', margin: '2rem auto' }}>
      <h2 style={{ textAlign: 'center' }}>{type === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
      
      {error && <p style={{ color: 'red', fontSize: '0.85rem', textAlign: 'center' }}>{error}</p>}

      {type === 'signup' && (
        <>
          <div>
            <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem', fontWeight: 600 }}>Full Name</label>
            <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem', fontWeight: 600 }}>I am a...</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <button 
                type="button" 
                onClick={() => setRole('customer')}
                style={{ padding: '8px', borderRadius: '8px', border: '1px solid var(--primary-green)', background: role === 'customer' ? 'var(--primary-green)' : 'transparent', color: role === 'customer' ? 'white' : 'var(--primary-green)' }}
              >Customer</button>
              <button 
                type="button" 
                onClick={() => setRole('farmer')}
                style={{ padding: '8px', borderRadius: '8px', border: '1px solid var(--primary-green)', background: role === 'farmer' ? 'var(--primary-green)' : 'transparent', color: role === 'farmer' ? 'white' : 'var(--primary-green)' }}
              >Farmer</button>
            </div>
          </div>
        </>
      )}

      <div>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem', fontWeight: 600 }}>Email Address</label>
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }} />
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem', fontWeight: 600 }}>Password</label>
        <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }} />
      </div>

      <button type="submit" disabled={loading} className="btn-primary" style={{ marginTop: '1rem' }}>
        {type === 'login' ? <LogIn size={18} /> : <UserPlus size={18} />}
        {loading ? 'Processing...' : type === 'login' ? 'Login' : 'Sign Up'}
      </button>

      <p style={{ textAlign: 'center', fontSize: '0.9rem', color: '#666' }}>
        {type === 'login' ? "Don't have an account? " : "Already have an account? "}
        <a href={type === 'login' ? '/signup' : '/login'} style={{ color: 'var(--primary-green)', fontWeight: 600 }}>{type === 'login' ? 'Sign Up' : 'Login'}</a>
      </p>
    </form>
  );
}
