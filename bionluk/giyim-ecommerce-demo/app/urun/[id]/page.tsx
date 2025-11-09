'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Header from '@/components/Header';
import { Product } from '@/types/product';
import { products } from '@/data/products';
import { useToast } from '@/components/ToastContainer';
import { useCart } from '@/components/CartContext';
import Image from 'next/image';
import Link from 'next/link';

// Mock görseller - yüksek kaliteli Unsplash görselleri (renk bazlı)
const getMockImage = (category: string, colorCode: string = '#FFFFFF', productId: string = '1') => {
  // Her ürün için farklı görsel varyasyonları
  const productVariations = parseInt(productId) % 3; // 0, 1, 2

  const baseImages: Record<string, string[][]> = {
    'Tişörtler': [
      [
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop&crop=center', // Beyaz/Gri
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
    '#FFFFFF': 0, // Beyaz
    '#F8F8F8': 0, // Açık gri
    '#000000': 1, // Siyah
    '#000080': 3, // Lacivert
    '#FF0000': 0, // Kırmızı (varsayılan beyaz)
    '#008000': 2, // Yeşil (varsayılan mavi)
    '#808080': 2, // Gri
    '#800080': 3, // Mor (lacivert)
    '#FFA500': 0, // Turuncu (beyaz)
    '#0000FF': 2, // Mavi
    '#8B4513': 2, // Kahve (gri)
    '#FFD700': 0, // Altın (beyaz)
  };

  const colorIndex = colorMap[colorCode] || 0;

  return baseImages[category]?.[productVariations]?.[colorIndex] || baseImages['Tişörtler'][0][0];
};

export default function ProductDetailPage() {
  const params = useParams();
  const { showSuccess, showError } = useToast();
  const { addItem, state: cartState } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedVariant, setSelectedVariant] = useState<any>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState('description');
  const [isFavorite, setIsFavorite] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const response = await fetch(`/api/products/${params.id}`);
        if (response.ok) {
          const data = await response.json();
          setProduct(data);
          if (data.variants && data.variants.length > 0) {
            setSelectedColor(data.variants[0].id);
            setSelectedVariant(data.variants[0]);
            if (data.variants[0].sizes.length > 0) {
              setSelectedSize(data.variants[0].sizes[0].size);
            }
          }
        }
      } catch (error) {
        console.error('Ürün yüklenirken hata:', error);
      } finally {
        setLoading(false);
      }
    }

    if (params.id) {
      fetchProduct();
    }
  }, [params.id]);

  useEffect(() => {
    if (selectedColor && product) {
      const variant = product.variants.find((v) => v.id === selectedColor);
      if (variant) {
        setSelectedVariant(variant);
        if (variant.sizes.length > 0 && !variant.sizes.find((s) => s.size === selectedSize)) {
          setSelectedSize(variant.sizes[0].size);
        }
      }
    }
  }, [selectedColor, product, selectedSize]);

  const handleAddToCart = async () => {
    if (!selectedColor || !selectedSize) {
      showError('Eksik Seçim', 'Lütfen renk ve beden seçiniz');
      return;
    }

    if (!product || !selectedVariant) {
      showError('Hata', 'Ürün bilgisi bulunamadı');
      return;
    }

    // Loading state'i başlat
    setIsAddingToCart(true);

    // Kısa bir delay ile gerçekçi his ver (opsiyonel)
    await new Promise(resolve => setTimeout(resolve, 300));

    // Sepete ürünü ekle
    addItem({
      productId: product.id,
      productName: product.name,
      productImage: getMockImage(product.category, selectedVariant.colorCode, product.id),
      color: selectedVariant.color,
      colorCode: selectedVariant.colorCode,
      size: selectedSize,
      price: product.price,
    });

    // Loading state'i kapat
    setIsAddingToCart(false);

    // Başarı toast'ı göster
    showSuccess(
      'Sepete Eklendi! 🎉',
      `${product.name} - ${selectedVariant.color} - ${selectedSize}`
    );
  };

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const text = `${product?.name} - MODA STORE`;

    switch (platform) {
      case 'whatsapp':
        window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`);
        break;
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`);
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`);
        break;
    }
  };

  // Simple click navigation
  const handleImageClick = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const imageWidth = rect.width;

    // Left half - previous image
    if (clickX < imageWidth / 2) {
      setActiveImage(prev => prev > 0 ? prev - 1 : galleryImages.length - 1);
    }
    // Right half - next image
    else {
      setActiveImage(prev => prev < galleryImages.length - 1 ? prev + 1 : 0);
    }
  };


  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="space-y-4">
                <div className="aspect-square bg-gray-200 rounded-lg"></div>
                <div className="grid grid-cols-4 gap-2">
                  {[1,2,3,4].map(i => <div key={i} className="aspect-square bg-gray-200 rounded"></div>)}
                </div>
              </div>
              <div className="space-y-6">
                <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                <div className="h-6 bg-gray-200 rounded w-1/2"></div>
                <div className="h-12 bg-gray-200 rounded w-1/3"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Ürün Bulunamadı</h1>
            <p className="text-gray-600 mb-8">Aradığınız ürün mevcut değil veya kaldırılmış olabilir.</p>
            <Link href="/" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
              Ana Sayfaya Dön
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const availableSizes = selectedVariant?.sizes.filter((s: any) => s.available) || [];

  // Mock gallery images - farklı açılardan aynı ürün
  const galleryImages = [
    getMockImage(product.category, selectedVariant?.colorCode || '#FFFFFF', product.id),
    getMockImage(product.category, selectedVariant?.colorCode || '#FFFFFF', (parseInt(product.id) + 1).toString()),
    getMockImage(product.category, selectedVariant?.colorCode || '#FFFFFF', (parseInt(product.id) + 2).toString()),
    getMockImage(product.category, selectedVariant?.colorCode || '#FFFFFF', (parseInt(product.id) + 3).toString()),
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Breadcrumb */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Link href="/" className="hover:text-gray-900 transition-colors">Ana Sayfa</Link>
          <span>/</span>
          <Link href={`/?category=${product.category}`} className="hover:text-gray-900 transition-colors">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">{product.name}</span>
              </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-24 pb-16">
        {/* Clean Product Showcase */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Product Gallery - Full Left Side */}
            <div className="relative bg-gray-50">
              {/* Main Image - Click Navigation */}
              <div
                className="relative w-full h-full min-h-[600px] lg:min-h-[70vh] flex items-center justify-center cursor-pointer"
                onClick={handleImageClick}
              >
                <div className="relative w-full h-full">
                  <Image
                    src={galleryImages[activeImage]}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-300"
                    priority
                  />

                  {/* Navigation Hint */}
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-4 text-white/70 text-sm">
                    <span>← Sol: Geri</span>
                    <span>Sağ: İleri →</span>
                  </div>

                  {/* Favorite Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsFavorite(!isFavorite);
                    }}
                    className="absolute top-6 right-6 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white hover:scale-110 transition-all duration-300 shadow-lg"
                  >
                    <svg
                      className={`w-5 h-5 ${isFavorite ? 'text-red-500 fill-current' : 'text-gray-700'}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Clean Product Info */}
            <div className="p-6 lg:p-8 flex items-center justify-center min-h-[70vh]">
              <div className="w-full max-w-sm space-y-6">
                {/* Simple Header */}
                <div className="space-y-3">
                  <div className="space-y-1">
                    <p className="text-xs text-gray-500 uppercase tracking-wide">{product.category}</p>
                    <h1 className="text-xl lg:text-2xl font-normal text-gray-900 leading-tight">
                  {product.name}
                </h1>
                  </div>

                  {/* Simple Rating */}
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      {[1,2,3,4,5].map(i => (
                        <svg key={i} className="w-3 h-3 text-yellow-400 fill-current" viewBox="0 0 24 24">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                        </svg>
                      ))}
                      <span className="text-xs text-gray-600 ml-1">4.8</span>
                    </div>
                    <span className="text-gray-300">•</span>
                    <span className="text-xs text-gray-500">24 yorum</span>
                  </div>
              </div>

                {/* Simple Price */}
                <div className="space-y-1">
                  <div className="flex items-baseline gap-2">
                {product.originalPrice && (
                      <span className="text-base text-gray-400 line-through">
                        {product.originalPrice.toFixed(0)} ₺
                  </span>
                )}
                    <span className="text-2xl font-normal text-gray-900">
                      {product.price.toFixed(0)} ₺
                </span>
                  </div>

                {discount > 0 && (
                    <span className="text-xs text-red-600 font-medium">
                      %{discount} indirim
                  </span>
                )}
              </div>

                {/* Clean Selections */}
                <div className="space-y-5">
              {/* Color Selection */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-medium text-gray-900">Renk</h3>
                      {selectedVariant && (
                        <span className="text-sm text-gray-600">{selectedVariant.color}</span>
                      )}
                    </div>
                <div className="flex gap-3">
                  {product.variants.map((variant) => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedColor(variant.id)}
                          className={`relative w-10 h-10 rounded-full border-2 transition-all duration-200 ${
                        selectedColor === variant.id
                              ? 'border-gray-900 shadow-lg scale-110'
                              : 'border-gray-200 hover:border-gray-400 hover:scale-105'
                      }`}
                      style={{ backgroundColor: variant.colorCode }}
                      title={variant.color}
                        >
                          {selectedColor === variant.id && (
                            <div className="absolute -top-1 -right-1 w-4 h-4 bg-gray-900 rounded-full flex items-center justify-center">
                              <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                          )}
                        </button>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-medium text-gray-900">Beden</h3>
                      <span className="text-xs text-gray-500 underline cursor-pointer hover:text-gray-700 transition-colors">Rehber</span>
                    </div>
                    <div className="grid grid-cols-6 gap-2">
                  {availableSizes.map((size: any) => (
                    <button
                      key={size.size}
                      onClick={() => setSelectedSize(size.size)}
                      disabled={!size.available}
                          className={`relative py-3 px-2 border-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        selectedSize === size.size
                              ? 'border-gray-900 bg-gray-900 text-white shadow-md'
                          : size.available
                              ? 'border-gray-200 hover:border-gray-400 hover:bg-gray-50 hover:shadow-sm'
                              : 'border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      {size.size}
                          {selectedSize === size.size && (
                            <div className="absolute -top-1 -right-1 w-3 h-3 bg-gray-900 rounded-full flex items-center justify-center">
                              <svg className="w-2 h-2 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                      )}
                    </button>
                  ))}
                </div>
                    {!selectedSize && availableSizes.length > 0 && (
                      <p className="text-xs text-amber-600 flex items-center gap-1">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 16.5c-.77.833.192 2.5 1.732 2.5z" />
                        </svg>
                        Lütfen beden seçiniz
                      </p>
                    )}
                  </div>

              </div>

                {/* Simple Action Buttons */}
                <div className="space-y-4 pt-6">
                  <button
                    onClick={handleAddToCart}
                    disabled={!selectedColor || !selectedSize || isAddingToCart}
                    className={`
                      group relative w-full py-4 px-6 font-medium rounded-xl transition-all duration-300 transform overflow-hidden
                      ${!selectedColor || !selectedSize
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : isAddingToCart
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white cursor-wait scale-95 shadow-lg'
                        : 'bg-gradient-to-r from-gray-900 to-gray-800 text-white hover:from-gray-800 hover:to-gray-700 hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl'
                      }
                    `}
                  >
                    {/* Loading Spinner */}
                    {isAddingToCart && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      </div>
                    )}

                    {/* Button Text */}
                    <span className={`${isAddingToCart ? 'opacity-0' : 'opacity-100'} transition-opacity duration-200`}>
                      {!selectedColor || !selectedSize
                        ? 'Seçim Yapın'
                        : isAddingToCart
                        ? 'Ekleniyor...'
                        : 'Sepete Ekle'
                      }
                    </span>

                    {/* Success Checkmark Animation */}
                    {!isAddingToCart && selectedColor && selectedSize && (
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                      </div>
                    )}

                    {/* Ripple Effect */}
                    <div className="absolute inset-0 rounded-xl overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                    </div>
                  </button>
                </div>

                {/* Gallery Thumbnails - Compact */}
                <div className="pt-6 flex justify-center">
                  <div className="flex gap-2">
                    {galleryImages.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setActiveImage(index)}
                        className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                          activeImage === index
                            ? 'border-gray-900 ring-1 ring-gray-900/20'
                            : 'border-gray-200 hover:border-gray-400'
                        }`}
                      >
                        <Image
                          src={image}
                          alt={`${product.name} ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                        {activeImage === index && (
                          <div className="absolute inset-0 bg-black/5 flex items-center justify-center">
                            <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center shadow-sm">
                              <svg className="w-2 h-2 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* Product Details - Soft & Minimal */}
        <div className="mt-20 bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="divide-y divide-gray-100">
            {/* Description Section */}
            <div className="p-8">
              <button
                onClick={() => setActiveTab(activeTab === 'description' ? '' : 'description')}
                className="w-full flex items-center justify-between text-left group"
              >
                <h3 className="text-lg font-light text-gray-900 group-hover:text-gray-700 transition-colors">
                  Ürün Açıklaması
                </h3>
                <svg
                  className={`w-5 h-5 text-gray-400 transition-transform duration-300 ease-out ${
                    activeTab === 'description' ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div className={`mt-6 overflow-hidden transition-all duration-500 ease-out ${
                activeTab === 'description'
                  ? 'max-h-96 opacity-100 translate-y-0'
                  : 'max-h-0 opacity-0 -translate-y-2'
              }`}>
                <div className="space-y-6 pb-2">
                  <p className="text-gray-600 leading-relaxed font-light">{product.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 mb-4 uppercase tracking-wider">Özellikler</h4>
                      <ul className="space-y-3 text-sm text-gray-600 font-light">
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
                          Yüksek kaliteli kumaş
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
                          Rahat kesim
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
                          Dayanıklı renk
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
                          Modern tasarım
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 mb-4 uppercase tracking-wider">Bakım</h4>
                      <ul className="space-y-3 text-sm text-gray-600 font-light">
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
                          30°C'de yıkanabilir
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
                          Çamaşır makinesinde
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
                          Asarak kurutun
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
                          Ütü kullanmayın
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Specifications Section */}
            <div className="p-8">
              <button
                onClick={() => setActiveTab(activeTab === 'specifications' ? '' : 'specifications')}
                className="w-full flex items-center justify-between text-left group"
              >
                <h3 className="text-lg font-light text-gray-900 group-hover:text-gray-700 transition-colors">
                  Teknik Özellikler
                </h3>
                <svg
                  className={`w-5 h-5 text-gray-400 transition-transform duration-300 ease-out ${
                    activeTab === 'specifications' ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div className={`mt-6 overflow-hidden transition-all duration-500 ease-out ${
                activeTab === 'specifications'
                  ? 'max-h-96 opacity-100 translate-y-0'
                  : 'max-h-0 opacity-0 -translate-y-2'
              }`}>
                <div className="space-y-4 pb-2">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center py-3">
                        <span className="text-sm font-light text-gray-900">Materyal</span>
                        <span className="text-sm text-gray-600 font-light">%100 Pamuk</span>
                      </div>
                      <div className="flex justify-between items-center py-3">
                        <span className="text-sm font-light text-gray-900">Kesim</span>
                        <span className="text-sm text-gray-600 font-light">Regular Fit</span>
                      </div>
                      <div className="flex justify-between items-center py-3">
                        <span className="text-sm font-light text-gray-900">Ülke</span>
                        <span className="text-sm text-gray-600 font-light">Türkiye</span>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center py-3">
                        <span className="text-sm font-light text-gray-900">Sezon</span>
                        <span className="text-sm text-gray-600 font-light">4 Mevsim</span>
                      </div>
                      <div className="flex justify-between items-center py-3">
                        <span className="text-sm font-light text-gray-900">Cinsiyet</span>
                        <span className="text-sm text-gray-600 font-light">Unisex</span>
                      </div>
                      <div className="flex justify-between items-center py-3">
                        <span className="text-sm font-light text-gray-900">Garanti</span>
                        <span className="text-sm text-gray-600 font-light">2 Yıl</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Curated Similar Products */}
        <div className="mt-20 bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="p-8 md:p-12">
            {/* Subtle Header */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-1 h-6 bg-gray-900 rounded-full"></div>
                <span className="text-sm font-medium text-gray-600 uppercase tracking-wider">
                  Benzer Seçenekler
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-400 font-light">
                <span>{products.filter((p: Product) => p.category === product.category && p.id !== product.id).slice(0, 4).length}</span>
                <span>ürün</span>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {products
                .filter((p: Product) => p.category === product.category && p.id !== product.id)
                .slice(0, 4)
                .map((similarProduct: Product) => {
                  const colors = similarProduct.variants.map(v => v.colorCode);
                  const discount = similarProduct.originalPrice
                    ? Math.round(((similarProduct.originalPrice - similarProduct.price) / similarProduct.originalPrice) * 100)
                    : 0;

                  return (
                    <Link
                      key={similarProduct.id}
                      href={`/urun/${similarProduct.id}`}
                      className="group cursor-pointer"
                    >
                      <div className="relative mb-3">
                        <div className="aspect-square bg-gray-50 rounded-xl overflow-hidden">
                          <Image
                            src={getMockImage(similarProduct.category, colors[0] || '#000000', similarProduct.id)}
                            alt={similarProduct.name}
                            width={400}
                            height={400}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                          />

                          {/* Subtle overlay on hover */}
                          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                          {/* Price badge */}
                          <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1">
                            <span className="text-xs font-medium text-gray-900">
                              {similarProduct.price.toFixed(0)}₺
                            </span>
                          </div>

                          {/* Discount badge if exists */}
                          {discount > 0 && (
                            <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-medium px-2 py-1 rounded-full">
                              -{discount}%
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Product Info */}
                      <div className="space-y-1">
                        <h3 className="font-light text-gray-900 text-sm leading-tight line-clamp-2 group-hover:text-gray-700 transition-colors">
                          {similarProduct.name}
                        </h3>
                        <div className="flex items-center gap-2">
                          <div className="flex gap-1">
                            {colors.slice(0, 3).map((color: string, idx: number) => (
                              <div
                                key={idx}
                                className="w-3 h-3 rounded-full border border-gray-200"
                                style={{ backgroundColor: color }}
                              />
                            ))}
                            {colors.length > 3 && (
                              <span className="text-xs text-gray-400 font-light">
                                +{colors.length - 3}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </Link>
                  );
                })}
            </div>

            {/* View More CTA */}
            <div className="mt-8 pt-6 border-t border-gray-100">
              <Link
                href={`/?category=${product.category}`}
                className="inline-flex items-center gap-2 text-sm font-light text-gray-600 hover:text-gray-900 transition-colors group"
              >
                <span>Bu kategorideki tüm ürünleri gör</span>
                <svg
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}


