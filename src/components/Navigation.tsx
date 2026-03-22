'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { createClient } from '../lib/supabase-client';
import { Home, LayoutDashboard, User, LogOut, BookOpen, MessageCircle } from 'lucide-react';

export default function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();
  const [session, setSession] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
    router.refresh();
  };

  const openWhatsApp = () => {
    window.open('https://api.whatsapp.com/send?phone=919157891574&text=Hi', '_blank');
  };

  return (
    <>
      <div 
        onClick={openWhatsApp}
        className="floating-btn whatsapp"
        style={{ 
          position: 'fixed', 
          bottom: '80px', 
          right: '16px', 
          width: '56px', 
          height: '56px', 
          borderRadius: '50%', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          color: 'white', 
          boxShadow: '0 4px 12px rgba(37, 211, 102, 0.4)', 
          cursor: 'pointer', 
          zIndex: 999,
          border: 'none'
        }}
      >
        <MessageCircle size={28} />
      </div>

      <nav style={{ 
        position: 'fixed', bottom: 0, left: 0, right: 0, 
        background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)',
        borderTop: '1px solid #eee', padding: '12px 1rem',
        display: 'flex', justifyContent: 'space-around', alignItems: 'center',
        zIndex: 1000,
        boxShadow: '0 -4px 12px rgba(0,0,0,0.05)'
      }}>
        <Link href="/" style={{ 
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
          color: pathname === '/' ? 'var(--primary-green)' : '#888',
          textDecoration: 'none', fontSize: '0.75rem', fontWeight: 600
        }}>
          <Home size={20} />
          <span>Explore</span>
        </Link>

        <Link href="/dashboard" style={{ 
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
          color: pathname === '/dashboard' ? 'var(--primary-green)' : '#888',
          textDecoration: 'none', fontSize: '0.75rem', fontWeight: 600
        }}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </Link>

        <Link href="/blog" style={{ 
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
          color: pathname === '/blog' ? 'var(--primary-green)' : '#888',
          textDecoration: 'none', fontSize: '0.75rem', fontWeight: 600
        }}>
          <BookOpen size={20} />
          <span>Blog</span>
        </Link>

        {session ? (
          <button onClick={handleLogout} style={{ 
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
            color: '#888', background: 'none', border: 'none',
            cursor: 'pointer', fontSize: '0.75rem', fontWeight: 600
          }}>
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        ) : (
          <Link href="/login" style={{ 
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
            color: pathname === '/login' ? 'var(--primary-green)' : '#888',
            textDecoration: 'none', fontSize: '0.75rem', fontWeight: 600
          }}>
            <User size={20} />
            <span>Login</span>
          </Link>
        )}
      </nav>
    </>
  );
}
