'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Product } from '@/types/product';

// Mock görseller - yüksek kaliteli Unsplash görselleri (renk bazlı)
const getMockImage = (category: string, colorCode: string = '#FFFFFF', productId: string = '1') => {
  // Her ürün için farklı görsel varyasyonları
  const productVariations = parseInt(productId) % 3; // 0, 1, 2

  const baseImages: Record<string, string[][]> = {
    'Tişörtler': [
      [
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop&crop=center', // Beyaz
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=600&fit=crop&crop=center', // Siyah
        'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=600&h=600&fit=crop&crop=center', // Mavi
        'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=600&fit=crop&crop=center', // Lacivert
      ],
      [
        'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=600&fit=crop&crop=center', // Beyaz tişört 2
        'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=600&fit=crop&crop=center', // Siyah tişört 2
        'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&h=600&fit=crop&crop=center', // Mavi tişört 2
        'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=600&h=600&fit=crop&crop=center', // Lacivert tişört 2
      ],
      [
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop&crop=center', // Beyaz tişört 3
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=600&fit=crop&crop=center', // Siyah tişört 3
        'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=600&h=600&fit=crop&crop=center', // Mavi tişört 3
        'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=600&fit=crop&crop=center', // Lacivert tişört 3
      ],
    ],
    'Gömlekler': [
      [
        'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=600&fit=crop&crop=center', // Beyaz
        'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=600&fit=crop&crop=center', // Mavi
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop&crop=center', // Siyah
        'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=600&fit=crop&crop=center', // Lacivert
      ],
      [
        'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&h=600&fit=crop&crop=center', // Beyaz gömlek 2
        'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&h=600&fit=crop&crop=center', // Mavi gömlek 2
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop&crop=center', // Siyah gömlek 2
        'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=600&fit=crop&crop=center', // Lacivert gömlek 2
      ],
    ],
    'Pantolonlar': [
      [
        'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=600&fit=crop&crop=center', // Lacivert
        'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&h=600&fit=crop&crop=center', // Siyah
        'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&h=600&fit=crop&crop=center', // Gri
        'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=600&fit=crop&crop=center', // Koyu
      ],
    ],
    'Elbiseler': [
      [
        'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=600&fit=crop&crop=center', // Kırmızı
        'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=600&h=600&fit=crop&crop=center', // Siyah
        'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=600&fit=crop&crop=center', // Lacivert
        'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=600&fit=crop&crop=center', // Beyaz
      ],
    ],
    'Ayakkabılar': [
      [
        'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=600&fit=crop&crop=center', // Beyaz
        'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600&h=600&fit=crop&crop=center', // Siyah
        'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600&h=600&fit=crop&crop=center', // Kahve
        'https://images.unsplash.com/photo-1544966503-7cc5ac882d5d?w=600&h=600&fit=crop&crop=center', // Mavi
      ],
    ],
    'Çantalar': [
      [
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop&crop=center', // Siyah
        'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=600&fit=crop&crop=center', // Kahve
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop&crop=center', // Kırmızı
        'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=600&fit=crop&crop=center', // Beyaz
      ],
    ],
    'Ceketler': [
      [
        'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=600&fit=crop&crop=center', // Siyah ceket
        'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=600&fit=crop&crop=center', // Lacivert ceket
        'https://images.unsplash.com/photo-1506629905607-0b8b3a3b6b0f?w=600&h=600&fit=crop&crop=center', // Gri ceket
        'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=600&fit=crop&crop=center', // Lacivert ceket 2
      ],
    ],
    'Yeni Koleksiyon': [
      [
        'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=600&fit=crop&crop=center', // Genel
        'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=600&fit=crop&crop=center', // Genel 2
        'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=600&fit=crop&crop=center', // Genel 3
        'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=600&fit=crop&crop=center', // Genel 4
      ],
    ],
  };

  // Renk koduna göre uygun görsel seç
  const colorMap: Record<string, number> = {
    '#FFFFFF': 0, '#F5F5F5': 0, '#000000': 1, '#000': 1,
    '#0066CC': 2, '#000080': 3, '#4169E1': 3, '#FF0000': 2,
    '#8B4513': 2, '#DC143C': 2, '#800080': 3
  };

  const images = baseImages[category] || baseImages['Tişörtler'];
  const variationImages = images[productVariations] || images[0];
  const colorIndex = colorMap[colorCode] || 0;

  return variationImages[colorIndex] || variationImages[0];
};

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [selectedColor, setSelectedColor] = useState(product.variants[0]?.colorCode || '#FFFFFF');

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  return (
    <Link
      href={`/urun/${product.id}`}
      className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-500 border border-gray-100 hover:border-purple-200 transform hover:-translate-y-1"
    >
      {/* Ürün Görseli */}
      <div className="aspect-square relative bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
        <Image
          src={getMockImage(product.category, selectedColor, product.id)}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
        />

        {/* Animated Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-pink-500/0 to-blue-500/0 group-hover:from-purple-500/10 group-hover:via-pink-500/5 group-hover:to-blue-500/10 transition-all duration-700"></div>

        {/* Floating particles */}

        {/* Enhanced Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>

        {/* Enhanced İndirim Etiketi */}
        {discount > 0 && (
          <div className="absolute top-4 right-4 z-20">
            <div className="relative">
              <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-full text-xs font-bold tracking-wide shadow-xl transform rotate-3 hover:rotate-0 transition-transform duration-300 animate-pulse">
                -{discount}%
              </span>
              <div className="absolute -inset-1 bg-gradient-to-r from-red-400 to-pink-400 rounded-full blur opacity-30 animate-pulse"></div>
            </div>
          </div>
        )}

        {/* New Product Badge */}
        {product.id === '1' && (
          <div className="absolute top-4 left-4 z-20">
            <div className="relative">
              <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1.5 rounded-full text-xs font-bold tracking-wide shadow-xl">
                ✨ Yeni
              </span>
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur opacity-30"></div>
            </div>
          </div>
        )}

        {/* Enhanced Hover'da Görünecek Renk Seçenekleri */}
        {product.variants.length > 1 && (
          <div className="absolute bottom-4 left-4 right-4 flex justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
            {product.variants.slice(0, 5).map((variant, index) => (
              <button
                key={variant.id}
                className={`relative w-5 h-5 rounded-full border-2 transition-all duration-300 transform ${
                  selectedColor === variant.colorCode
                    ? 'border-white scale-125 shadow-xl ring-2 ring-white/50'
                    : 'border-white/70 hover:border-white hover:scale-110 hover:shadow-lg'
                }`}
                style={{
                  backgroundColor: variant.colorCode,
                  animationDelay: `${index * 100}ms`
                }}
                title={variant.color}
                onMouseEnter={(e) => {
                  e.stopPropagation();
                  setSelectedColor(variant.colorCode);
                }}
                onMouseLeave={() => setSelectedColor(product.variants[0]?.colorCode || '#FFFFFF')}
              >
                {selectedColor === variant.colorCode && (
                  <div className="absolute inset-0 rounded-full bg-white/20 animate-pulse"></div>
                )}
              </button>
            ))}
            {product.variants.length > 5 && (
              <div className="w-5 h-5 rounded-full border-2 border-white/70 bg-gradient-to-r from-purple-400/20 to-pink-400/20 flex items-center justify-center text-[10px] font-light text-white backdrop-blur-sm">
                +{product.variants.length - 5}
              </div>
            )}
          </div>
        )}

        {/* Enhanced Hover'da Görünecek Hızlı İnfo */}
        <div className="absolute inset-x-4 bottom-20 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-6 group-hover:translate-y-0">
          <div className="bg-white/95 backdrop-blur-md rounded-xl px-5 py-4 shadow-2xl border border-white/20">
            <h3 className="font-semibold text-gray-900 text-sm leading-tight mb-2 truncate">
              {product.name}
            </h3>
            <div className="flex items-center gap-3">
              {product.originalPrice && (
                <span className="text-gray-400 line-through text-xs font-medium">
                  {product.originalPrice.toFixed(0)} ₺
                </span>
              )}
              <span className="text-gray-900 font-bold text-lg bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                {product.price.toFixed(0)} ₺
              </span>
            </div>
            <div className="mt-2 flex items-center gap-1">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-3 h-3 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full"></div>
                ))}
              </div>
              <span className="text-xs text-gray-600 font-medium ml-1">(4.8)</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

