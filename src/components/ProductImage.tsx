'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Leaf, ImageOff } from 'lucide-react';

interface ProductImageProps {
  src: string | undefined;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  style?: React.CSSProperties;
}

export default function ProductImage({ 
  src, 
  alt, 
  fill, 
  width = 100, 
  height = 100, 
  className,
  style 
}: ProductImageProps) {
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  if (error || !src) {
    return (
      <div 
        className={className}
        style={{
          width: fill ? '100%' : width,
          height: fill ? '100%' : height,
          background: '#f1f5f9',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#cbd5e1',
          borderRadius: '8px',
          ...style
        }}
      >
        <Leaf size={32} />
      </div>
    );
  }

  return (
    <div 
      className={className}
      style={{
        position: 'relative',
        width: fill ? '100%' : width,
        height: fill ? '100%' : height,
        background: loading ? '#f1f5f9' : 'transparent',
        borderRadius: '8px',
        overflow: 'hidden',
        ...style
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill={fill}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        style={{ 
          objectFit: 'cover',
          transition: 'opacity 0.3s ease'
        }}
        onLoad={() => setLoading(false)}
        onError={() => {
          setError(true);
          setLoading(false);
        }}
      />
      {loading && (
        <div 
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%)',
            backgroundSize: '200% 100%',
            animation: 'shimmer 1.5s infinite',
          }}
        />
      )}
    </div>
  );
}
