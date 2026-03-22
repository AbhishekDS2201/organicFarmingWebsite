'use client';

import { Search, X } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useCallback, useEffect } from 'react';

export default function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');

  const handleSearch = useCallback((term: string) => {
    setSearchTerm(term);
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      const params = new URLSearchParams(searchParams);
      if (searchTerm) {
        params.set('q', searchTerm);
      } else {
        params.delete('q');
      }
      const queryString = params.toString();
      router.push(`/?${queryString}`);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchTerm, searchParams, router]);

  const clearSearch = () => {
    setSearchTerm('');
    const params = new URLSearchParams(searchParams);
    params.delete('q');
    router.push(`/?${params.toString()}`);
  };

  return (
    <div style={{ marginBottom: '1rem' }}>
      <div 
        style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '8px', 
          background: 'white', 
          padding: '12px 16px', 
          borderRadius: '12px', 
          border: '2px solid #e2e8f0',
          transition: 'all 0.2s ease'
        }}
      >
        <Search size={20} color="#94a3b8" />
        <input 
          type="text" 
          placeholder="Search products (e.g. Tomatoes, Honey)" 
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
          style={{ 
            border: 'none', 
            width: '100%', 
            fontSize: '1rem', 
            outline: 'none',
            color: '#1e293b'
          }}
        />
        {searchTerm && (
          <button 
            onClick={clearSearch}
            style={{
              background: '#f1f5f9',
              border: 'none',
              borderRadius: '50%',
              width: '24px',
              height: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#64748b'
            }}
          >
            <X size={14} />
          </button>
        )}
      </div>
    </div>
  );
}
