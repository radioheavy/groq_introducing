'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';

interface OrderData {
  orderId: string;
  items: any[];
  totalPrice: number;
  paymentMethod: string;
  customerInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
  };
  orderDate: string;
}

export default function OrderSuccessPage() {
  const searchParams = useSearchParams();
  const [orderData, setOrderData] = useState<OrderData | null>(null);

  useEffect(() => {
    // localStorage'dan sipariş bilgilerini al
    const savedOrder = localStorage.getItem('lastOrder');
    if (savedOrder) {
      const parsedOrder = JSON.parse(savedOrder);
      setOrderData(parsedOrder);
    }
  }, []);

  const getPaymentMethodName = (method: string) => {
    switch (method) {
      case 'stripe': return 'Stripe';
      case 'paytr': return 'PayTR';
      case 'kredi-karti': return 'Kredi Kartı';
      case 'kapida-odeme': return 'Kapıda Ödeme';
      default: return method;
    }
  };
  if (!orderData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center px-4">
        <div className="max-w-2xl mx-auto text-center">
          {/* Success Icon */}
          <div className="mb-8">
            <div className="w-24 h-24 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>

          <h1 className="text-4xl lg:text-5xl font-light text-gray-900 mb-4">
            Siparişiniz Başarıyla Tamamlandı! 🎉
          </h1>

          <p className="text-xl text-gray-600 font-light mb-8 leading-relaxed">
            Siparişiniz için teşekkür ederiz. Sipariş detayları e-posta adresinize gönderildi.
          </p>

          <Link
            href="/"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl font-medium hover:from-gray-800 hover:to-gray-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <span>Alışverişe Devam Et</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h1 className="text-3xl lg:text-4xl font-light text-gray-900 mb-2">
            Siparişiniz Başarıyla Tamamlandı! 🎉
          </h1>
          <p className="text-lg text-gray-600 font-light">
            Sipariş detayları e-posta adresinize gönderildi.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Summary */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Details */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Sipariş Detayları</h2>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Sipariş Numarası:</span>
                    <p className="font-semibold text-gray-900">{orderData.orderId}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Ödeme Yöntemi:</span>
                    <p className="font-semibold text-gray-900">{getPaymentMethodName(orderData.paymentMethod)}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Sipariş Tarihi:</span>
                    <p className="font-semibold text-gray-900">
                      {new Date(orderData.orderDate).toLocaleDateString('tr-TR')}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-600">Durum:</span>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Onaylandı
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Ordered Items */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Sipariş Edilen Ürünler</h3>
              <div className="space-y-4">
                {orderData.items.map((item, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 border border-gray-100 rounded-lg">
                    <div className="relative w-16 h-16 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={item.productImage}
                        alt={item.productName}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-900 truncate">{item.productName}</h4>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                        <span>{item.color}</span>
                        <span>•</span>
                        <span>Beden: {item.size}</span>
                        <span>•</span>
                        <span>Adet: {item.quantity}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">
                        {(item.price * item.quantity).toFixed(0)} TL
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery Info */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Teslimat Bilgileri</h3>
              <div className="space-y-2 text-sm">
                <p><span className="text-gray-600">Alıcı:</span> {orderData.customerInfo.firstName} {orderData.customerInfo.lastName}</p>
                <p><span className="text-gray-600">Adres:</span> {orderData.customerInfo.address}</p>
                <p><span className="text-gray-600">Şehir:</span> {orderData.customerInfo.city} {orderData.customerInfo.postalCode}</p>
                <p><span className="text-gray-600">Telefon:</span> {orderData.customerInfo.phone}</p>
                <p><span className="text-gray-600">E-posta:</span> {orderData.customerInfo.email}</p>
              </div>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sticky top-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Sipariş Özeti</h3>

              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Ürünler ({orderData.items.length})</span>
                  <span className="text-gray-900 font-medium">{orderData.totalPrice.toFixed(0)} TL</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Kargo</span>
                  <span className="text-emerald-600 font-medium">Ücretsiz</span>
                </div>
                <hr className="border-gray-200" />
                <div className="flex justify-between text-lg font-bold">
                  <span className="text-gray-900">Toplam</span>
                  <span className="text-gray-900">{orderData.totalPrice.toFixed(0)} TL</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="text-center">
                  <p className="text-xs text-gray-500 mb-4">
                    Tahmini teslimat: 3-5 iş günü
                  </p>
                  <div className="flex justify-center gap-3">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="text-center mt-8">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl font-medium hover:from-gray-800 hover:to-gray-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <span>Alışverişe Devam Et</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>

            <button
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-gray-900 border-2 border-gray-200 rounded-xl font-medium hover:border-gray-300 hover:bg-gray-50 transition-all duration-300"
            >
              <span>Siparişi Yazdır</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
            </button>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              Sorularınız mı var? Müşteri hizmetlerimizle iletişime geçin.
            </p>
            <div className="flex justify-center gap-6 mt-4 text-sm text-gray-400">
              <a href="mailto:siparis@modastore.com" className="hover:text-gray-600 transition-colors">
                📧 siparis@modastore.com
              </a>
              <a href="tel:+905551234567" className="hover:text-gray-600 transition-colors">
                📞 +90 555 123 45 67
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl font-medium hover:from-gray-800 hover:to-gray-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <span>Alışverişe Devam Et</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>

          <Link
            href="/siparislerim"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-gray-900 border-2 border-gray-200 rounded-xl font-medium hover:border-gray-300 hover:bg-gray-50 transition-all duration-300"
          >
            <span>Siparişlerimi Görüntüle</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </Link>
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500 mb-4">
            Sorularınız mı var? Müşteri hizmetlerimizle iletişime geçin.
          </p>
          <div className="flex justify-center gap-6 text-sm text-gray-400">
            <a href="mailto:destek@modastore.com" className="hover:text-gray-600 transition-colors">
              📧 destek@modastore.com
            </a>
            <a href="tel:+905551234567" className="hover:text-gray-600 transition-colors">
              📞 +90 555 123 45 67
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
