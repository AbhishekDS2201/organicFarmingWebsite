'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import CategoryCard from './CategoryCard';

const CATEGORIES = [
  { id: 'all', name: 'All', icon: '🌿' },
  { id: 'vegetables', name: 'Vegetables', icon: '🥬' },
  { id: 'fruits', name: 'Fruits', icon: '🍎' },
  { id: 'dairy', name: 'Dairy & Eggs', icon: '🥛' },
  { id: 'grains', name: 'Grains', icon: '🌾' },
  { id: 'spices', name: 'Spices', icon: '🌿' },
  { id: 'organic', name: 'Organic', icon: '🌱' },
  { id: 'seeds', name: 'Seeds', icon: '🌻' },
];

export default function CategoryFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get('category') || 'all';

  function handleCategory(id: string) {
    const params = new URLSearchParams();
    if (id !== 'all') {
      params.set('category', id);
    }
    const queryString = params.toString();
    router.push(`/?${queryString}`);
  }

  return (
    <div 
      className="hide-scrollbar" 
      style={{ 
        display: 'flex', 
        gap: '10px', 
        overflowX: 'auto', 
        paddingBottom: '1rem',
        paddingTop: '0.5rem'
      }}
    >
      {CATEGORIES.map((cat) => {
        const isActive = currentCategory === cat.id;
        return (
          <button
            key={cat.id}
            onClick={() => handleCategory(cat.id)}
            style={{
              display: 'flex', 
              alignItems: 'center', 
              gap: '6px', 
              whiteSpace: 'nowrap',
              padding: '10px 18px', 
              borderRadius: '12px', 
              border: `2px solid ${isActive ? 'var(--primary-green)' : '#e2e8f0'}`,
              transition: 'all 0.2s ease', 
              fontSize: '0.85rem', 
              cursor: 'pointer',
              background: isActive ? 'var(--primary-green)' : 'white',
              color: isActive ? 'white' : '#555',
              fontWeight: 700,
              boxShadow: isActive ? '0 4px 12px rgba(45, 90, 39, 0.25)' : '0 2px 4px rgba(0,0,0,0.05)',
              transform: isActive ? 'scale(1.02)' : 'scale(1)',
            }}
            onMouseEnter={(e) => {
              if (!isActive) {
                e.currentTarget.style.borderColor = 'var(--secondary-green)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                e.currentTarget.style.borderColor = '#e2e8f0';
                e.currentTarget.style.transform = 'scale(1)';
              }
            }}
          >
            <span style={{ fontSize: '1.1rem' }}>{cat.icon}</span>
            {cat.name}
          </button>
        );
      })}
    </div>
  );
}
