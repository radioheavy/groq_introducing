'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { products } from '@/data/products';
import { Product } from '@/types/product';
import { useCart } from './CartContext';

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
    '#FFFFFF': 0, '#F5F5F5': 0, '#000000': 1, '#000': 1,
    '#0066CC': 2, '#000080': 3, '#4169E1': 3, '#FF0000': 2,
    '#8B4513': 2, '#DC143C': 2, '#800080': 3
  };

  const images = baseImages[category] || baseImages['Tişörtler'];
  const variationImages = images[productVariations] || images[0];
  const colorIndex = colorMap[colorCode] || 0;

  return variationImages[colorIndex] || variationImages[0];
};

export default function Header() {
  const { state: cartState } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isSearchOpen) return;

      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setSearchQuery('');
        setSelectedIndex(-1);
        return;
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => {
          const maxIndex = products.filter(product =>
            product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.category.toLowerCase().includes(searchQuery.toLowerCase())
          ).slice(0, 5).length - 1;
          return prev < maxIndex ? prev + 1 : prev;
        });
        return;
      }

      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
        return;
      }

      if (e.key === 'Enter' && selectedIndex >= 0) {
        e.preventDefault();
        const filteredProducts = products.filter(product =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.category.toLowerCase().includes(searchQuery.toLowerCase())
        ).slice(0, 5);
        if (filteredProducts[selectedIndex]) {
          window.location.href = `/urun/${filteredProducts[selectedIndex].id}`;
        }
        return;
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (isSearchOpen && !(e.target as Element).closest('.search-container')) {
        setIsSearchOpen(false);
        setSearchQuery('');
        setSelectedIndex(-1);
      }
      if (isAccountOpen && !(e.target as Element).closest('.account-container')) {
        setIsAccountOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isSearchOpen, isAccountOpen, searchQuery, selectedIndex]);

  const categories = [
    'Yeni Koleksiyon',
    'Kadın',
    'Erkek',
    'Aksesuar',
    'Kampanyalar',
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100'
          : 'bg-white border-b border-gray-50'
      }`}
    >
      {/* Top Bar - Üst Bilgi Çubuğu */}
      <div className="hidden lg:block border-b border-gray-100 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-9 text-xs text-gray-600">
            <div className="flex items-center gap-6">
              <span>Ücretsiz Kargo | 500₺ ve Üzeri</span>
              <span>•</span>
              <span>Hızlı Teslimat</span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="#" className="hover:text-gray-900 transition-colors">
                Müşteri Hizmetleri
              </Link>
              <span>•</span>
              <Link href="#" className="hover:text-gray-900 transition-colors">
                Mağazalarımız
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center space-x-2 group"
          >
            <div className="text-2xl font-light tracking-wider text-gray-900 group-hover:text-gray-700 transition-colors">
              MODA
            </div>
            <div className="w-px h-6 bg-gray-300"></div>
            <div className="text-xs font-light tracking-[0.2em] text-gray-500 uppercase">
              STORE
            </div>
          </Link>

          {/* Desktop Navigation - Centered */}
          <nav className="hidden lg:flex items-center space-x-1">
            {categories.map((category, index) => (
              <Link
                key={category}
                href={index === 0 ? '/' : `/?category=${category}`}
                className="px-4 py-2 text-sm font-light tracking-wide text-gray-700 hover:text-gray-900 transition-all duration-200 relative group"
              >
                {category}
                <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-px bg-gray-900 transition-all duration-300 group-hover:w-3/4"></span>
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center space-x-1">
            {/* Search */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-gray-600 hover:text-gray-900 transition-colors relative group"
              aria-label="Ara"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                />
              </svg>
            </button>

            {/* Account */}
            <div className="relative account-container">
              <button
                onClick={() => setIsAccountOpen(true)}
                className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
                aria-label="Hesabım"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                  />
                </svg>
              </button>

              {/* Account Dropdown */}
              {isAccountOpen && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-gray-200 shadow-lg z-50 rounded-lg animate-in slide-in-from-top-2 duration-200">
                  <div className="py-2">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-sm font-medium text-gray-900">Hoş Geldiniz</p>
                      <p className="text-xs text-gray-500">Hesabınıza giriş yapın</p>
                    </div>

                    <Link
                      href="#"
                      className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      onClick={() => setIsAccountOpen(false)}
                    >
                      <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                      </svg>
                      Giriş Yap
                    </Link>

                    <Link
                      href="#"
                      className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      onClick={() => setIsAccountOpen(false)}
                    >
                      <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                      </svg>
                      Kayıt Ol
                    </Link>

                    <hr className="my-2 border-gray-100" />

                    <Link
                      href="#"
                      className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      onClick={() => setIsAccountOpen(false)}
                    >
                      <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Siparişlerim
                    </Link>

                    <Link
                      href="#"
                      className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      onClick={() => setIsAccountOpen(false)}
                    >
                      <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      Favorilerim
                    </Link>

                    <Link
                      href="#"
                      className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      onClick={() => setIsAccountOpen(false)}
                    >
                      <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      Hesabım
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Cart */}
            <Link
              href="/sepet"
              className="p-2 text-gray-600 hover:text-gray-900 transition-colors relative block"
              aria-label="Sepet"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.25 10.5V6a2.25 2.25 0 114.5 0v4.5m-4.5 0h9"
                />
              </svg>
              <span className="absolute top-1 right-1 w-4 h-4 bg-gray-900 text-white text-[10px] rounded-full flex items-center justify-center font-light">
                {cartState.totalItems}
              </span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-gray-600 hover:text-gray-900 transition-colors ml-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Menü"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Compact Search Dropdown */}
      {isSearchOpen && (
        <div className="search-container absolute top-full right-0 mt-2 w-96 bg-white border border-gray-200 shadow-xl z-50 rounded-lg animate-in slide-in-from-top-2 duration-200">
          <div className="p-4">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ürün, kategori veya marka ara..."
                className="w-full pl-10 pr-10 py-3 text-sm border-0 focus:outline-none focus:ring-0 placeholder-gray-400"
                autoFocus
              />
              <svg
                className="absolute left-0 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 ml-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                />
              </svg>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-0 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 hover:text-gray-600 mr-3"
                >
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>

            {/* Quick Results */}
            {searchQuery.length > 0 && (
              <div className="mt-3">
                <div className="space-y-1 max-h-60 overflow-y-auto">
                  {(() => {
                    const filteredProducts = products.filter(product =>
                      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      product.category.toLowerCase().includes(searchQuery.toLowerCase())
                    ).slice(0, 5);

                    if (filteredProducts.length === 0) {
                      return (
                        <div className="text-center py-4">
                          <p className="text-sm text-gray-500">"{searchQuery}" bulunamadı</p>
                        </div>
                      );
                    }

                    return filteredProducts.map((product, index) => (
                      <Link
                        key={product.id}
                        href={`/urun/${product.id}`}
                        onClick={() => {
                          setIsSearchOpen(false);
                          setSearchQuery('');
                          setSelectedIndex(-1);
                        }}
                        className={`flex items-center gap-3 p-2 rounded transition-colors ${
                          selectedIndex === index
                            ? 'bg-blue-50 border border-blue-200'
                            : 'hover:bg-gray-50'
                        }`}
                      >
                        <div className="w-12 h-12 bg-gray-100 rounded overflow-hidden flex-shrink-0">
                          <Image
                            src={getMockImage(product.category, product.variants[0]?.colorCode || '#FFFFFF', product.id)}
                            alt={product.name}
                            width={48}
                            height={48}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {product.name}
                          </p>
                          <p className="text-xs text-gray-500 truncate">{product.category}</p>
                        </div>
                        <div className="text-sm font-medium text-gray-900 flex-shrink-0">
                          {product.price.toFixed(0)} ₺
                        </div>
                      </Link>
                    ));
                  })()}
                </div>
              </div>
            )}

            {/* Quick Suggestions */}
            {searchQuery.length === 0 && (
              <div className="mt-3">
                <p className="text-xs font-medium text-gray-900 mb-2">Popüler Aramalar</p>
                <div className="flex flex-wrap gap-1">
                  {['Tişört', 'Kot Pantolon', 'Sneaker', 'Çanta', 'Kazak', 'Ceket', 'Yeni Koleksiyon'].map((term) => (
                    <button
                      key={term}
                      onClick={() => setSearchQuery(term)}
                      className="px-3 py-1 text-xs text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors border border-transparent hover:border-gray-200"
                    >
                      {term}
                    </button>
                  ))}
                </div>
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <p className="text-xs text-gray-500">İpucu: ↑↓ ok tuşları ile gezinin, Enter ile seçin</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white">
          <nav className="px-4 py-6 space-y-1">
            {categories.map((category, index) => (
              <Link
                key={category}
                href={index === 0 ? '/' : `/?category=${category}`}
                className="block py-3 text-sm font-light tracking-wide text-gray-700 hover:text-gray-900 transition-colors border-b border-gray-50 last:border-0"
                onClick={() => setIsMenuOpen(false)}
              >
                {category}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
