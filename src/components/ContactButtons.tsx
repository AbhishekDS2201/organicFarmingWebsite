'use client';

import { useState, useEffect, useCallback } from 'react';
import { Phone, MessageCircle, Lock, ArrowRight } from 'lucide-react';
import { createClient } from '../lib/supabase-client';
import Link from 'next/link';

interface ContactButtonsProps {
  farmerId: string;
  phone: string;
  farmerName: string;
}

export default function ContactButtons({ farmerId, phone, farmerName }: ContactButtonsProps) {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    const getSession = async () => {
      const { data } = await supabase.auth.getSession();
      setSession(data.session);
    };
    getSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  const handleContact = useCallback(async (type: 'call' | 'whatsapp') => {
    if (!session) return;
    
    setLoading(true);
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          farmerId,
          customerPhone: session.user.email || session.user.phone,
          type: type === 'call' ? 'call' : 'whatsapp',
        }),
      });
    } catch (err) {
      console.error('Lead logging failed', err);
    }

    if (type === 'call') {
      window.location.href = `tel:${phone}`;
    } else {
      const msg = encodeURIComponent(`Hi ${farmerName}, I saw your product on Organic Marketplace! How can I order?`);
      window.open(`https://wa.me/${phone}?text=${msg}`, '_blank');
    }
    setLoading(false);
  }, [session, farmerId, phone, farmerName]);

  if (!session) {
    return (
      <Link 
        href="/login" 
        className="btn-enquire" 
        style={{ 
          textDecoration: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          padding: '14px',
          background: 'linear-gradient(135deg, var(--primary-green), var(--secondary-green))',
          color: 'white',
          borderRadius: '12px',
          fontWeight: 700,
          fontSize: '0.9rem',
          transition: 'all 0.2s ease',
          cursor: 'pointer',
        }}
      >
        <Lock size={18} />
        <span>Login to Enquire</span>
        <ArrowRight size={16} />
      </Link>
    );
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
      <button 
        onClick={() => handleContact('call')}
        disabled={loading}
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
          padding: '12px', borderRadius: '10px', border: 'none', cursor: 'pointer',
          background: 'var(--secondary-green)', color: 'white', fontWeight: 700, fontSize: '0.85rem',
          transition: 'all 0.2s ease',
          opacity: loading ? 0.7 : 1,
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        <Phone size={18} />
        Call Now
      </button>
      <button 
        onClick={() => handleContact('whatsapp')}
        disabled={loading}
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
          padding: '12px', borderRadius: '10px', border: 'none', cursor: 'pointer',
          background: '#25D366', color: 'white', fontWeight: 700, fontSize: '0.85rem',
          transition: 'all 0.2s ease',
          opacity: loading ? 0.7 : 1,
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        <MessageCircle size={18} />
        WhatsApp
      </button>
    </div>
  );
}
