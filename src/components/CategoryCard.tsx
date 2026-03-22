'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface CategoryCardProps {
  id: string;
  name: string;
  icon: string;
  count?: number;
}

export default function CategoryCard({ id, name, icon, count }: CategoryCardProps) {
  const router = useRouter();

  function handleClick() {
    router.push(`/category/${encodeURIComponent(id.toLowerCase())}`);
  }

  return (
    <Link 
      href={`/category/${encodeURIComponent(id.toLowerCase())}`}
      style={{ 
        textDecoration: 'none',
        minWidth: '100px',
        textAlign: 'center',
        background: 'white',
        padding: '1rem 0.75rem',
        borderRadius: '12px',
        border: '1px solid #e2e8f0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '6px',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(45, 90, 39, 0.15)';
        e.currentTarget.style.borderColor = 'var(--primary-green)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.borderColor = '#e2e8f0';
      }}
    >
      <span style={{ fontSize: '1.75rem' }}>{icon}</span>
      <span style={{ 
        fontSize: '0.8rem', 
        fontWeight: 600, 
        color: '#334155',
        lineHeight: '1.2'
      }}>
        {name}
      </span>
      {count !== undefined && (
        <span style={{ 
          fontSize: '0.7rem', 
          color: '#94a3b8',
          fontWeight: 500
        }}>
          {count} items
        </span>
      )}
    </Link>
  );
}
