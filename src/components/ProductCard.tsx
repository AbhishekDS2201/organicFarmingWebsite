'use client';

import { MapPin, CheckCircle, Leaf } from 'lucide-react';
import { Product } from '../types';
import Link from 'next/link';
import ContactButtons from './ContactButtons';
import ProductImage from './ProductImage';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const originalPrice = Math.round(product.price * 1.2);
  const discount = 20;

  return (
    <div 
      className="glass-card" 
      style={{ 
        display: 'flex', 
        flexDirection: 'column',
        gap: '1rem',
        padding: '1rem',
        background: 'white',
        border: '1px solid #e1e4e8',
        borderRadius: '12px',
        transition: 'all 0.2s ease',
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.08)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Top Row: Image & Quick Info */}
      <Link href={`/products/${product.id}`} style={{ textDecoration: 'none' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '100px 1fr', gap: '1rem' }}>
          {/* Left: Image */}
          <div style={{ position: 'relative' }}>
            <ProductImage
              src={product.image_url}
              alt={product.name}
              width={100}
              height={100}
            />
            <div className="badge-discount" style={{ top: '-6px', right: '-6px' }}>
              {discount}% OFF
            </div>
          </div>

          {/* Right: Product Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', justifyContent: 'center' }}>
            <h3 style={{ 
              fontSize: '1rem', 
              color: '#1e293b', 
              margin: 0, 
              lineHeight: '1.3', 
              fontWeight: 600,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}>
              {product.name}
            </h3>
            <span className="badge-organic">
              <Leaf size={10} /> Organic
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.75rem', color: '#94a3b8', textDecoration: 'line-through' }}>₹{originalPrice}</span>
              <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--primary-green)' }}>₹{product.price}</span>
              <span style={{ fontSize: '0.75rem', color: '#64748b' }}>/ {product.unit}</span>
            </div>
          </div>
        </div>
      </Link>

      {/* Category & Stock */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link 
          href={`/category/${encodeURIComponent(product.category?.toLowerCase() || '')}`}
          style={{ 
            textDecoration: 'none',
            fontSize: '0.8rem', 
            color: 'var(--primary-green)', 
            background: '#f0fdf4', 
            padding: '4px 10px', 
            borderRadius: '6px',
            fontWeight: 600,
            transition: 'all 0.2s ease'
          }}
        >
          {product.category}
        </Link>
        <span className={`badge-stock ${!product.in_stock ? 'low' : ''}`}>
          {product.in_stock ? 'In Stock' : 'Out of Stock'}
        </span>
      </div>

      {/* Seller Info */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        padding: '10px',
        background: '#f8fafc',
        borderRadius: '8px'
      }}>
        <div>
          <p style={{ fontWeight: 700, fontSize: '0.9rem', margin: 0 }}>{product.profiles?.full_name || 'Local Farmer'}</p>
          <p style={{ fontSize: '0.75rem', color: '#64748b', margin: 0, display: 'flex', alignItems: 'center', gap: '4px' }}>
            <MapPin size={12} /> {product.profiles?.location || 'India'}
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#16a34a', fontSize: '0.75rem', fontWeight: 600 }}>
          <CheckCircle size={14} />
          Verified
        </div>
      </div>

      {/* Contact Buttons */}
      <ContactButtons 
        farmerId={product.farmer_id} 
        phone={product.profiles?.phone || ''}
        farmerName={product.profiles?.full_name || ''}
      />
    </div>
  );
}
