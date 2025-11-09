import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import Header from '@/components/Header';

interface HomeProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function Home({ searchParams }: HomeProps) {
  const searchParamsResolved = await searchParams;
  const selectedCategory = searchParamsResolved.category;
  const allFilteredProducts = selectedCategory
    ? products.filter((product) => product.category === selectedCategory)
    : products;

  // Ana sayfada sadece ilk 12 ürünü göster
  const filteredProducts = selectedCategory ? allFilteredProducts : allFilteredProducts.slice(0, 12);

  return (
    <div className="bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <Header />

      {/* Hero Section - Full Screen with Visual Elements */}
      <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-20 lg:pt-32">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-200/20 to-purple-200/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-pink-200/20 to-orange-200/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-green-200/20 to-teal-200/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '4s'}}></div>
        </div>


        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center">

            <h1 className="text-6xl lg:text-7xl xl:text-8xl font-light tracking-tight bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent leading-none mb-8">
              Moda
            </h1>

            <div className="relative mb-12">
              <div className="w-32 h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent mx-auto"></div>
              <div className="absolute inset-0 w-32 h-px bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mx-auto opacity-50"></div>
            </div>

            <div className="mb-12">
              <p className="text-xl text-gray-600 font-light mb-8 max-w-2xl mx-auto">
                Zamanötesi tasarımlar, premium kalite ve sürdürülebilir moda.
              </p>
            </div>

            <a
              href="#products"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-full hover:from-gray-800 hover:to-gray-700 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
            >
              <span className="text-sm font-medium tracking-wide">Koleksiyonu Keşfet</span>
              <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </a>
          </div>
        </div>

        {/* Decorative bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-16 fill-white">
            <path d="M0,120 C150,100 350,0 600,20 C850,40 1050,120 1200,100 L1200,120 L0,120 Z"></path>
          </svg>
        </div>
      </section>

      <main id="products" className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pb-20">

        {/* Category Filter */}
        {selectedCategory && (
          <div className="mb-16 pt-12 border-t border-gray-100">
            <p className="text-sm text-gray-500 font-light tracking-wide">
              <span className="text-gray-900">{selectedCategory}</span> kategorisinde{' '}
              <span className="text-gray-900">{filteredProducts.length}</span> ürün
            </p>
          </div>
        )}

        {!selectedCategory && (
          <div className="mb-24 text-center py-20 relative">

            <div className="max-w-4xl mx-auto relative z-10">

              <h2 className="text-5xl lg:text-6xl xl:text-7xl font-light tracking-tight bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent leading-none mb-8">
                Koleksiyonumuz
              </h2>

              <div className="relative mb-12">
                <div className="w-40 h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent mx-auto"></div>
                <div className="absolute inset-0 w-40 h-px bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 mx-auto opacity-60"></div>
              </div>

              <p className="text-lg text-gray-600 font-light max-w-2xl mx-auto leading-relaxed">
                En yeni ve trend ürünleri keşfedin. Kaliteli malzemeler ve zamanötesi tasarımlar ile hazırladığımız koleksiyonumuz sizleri bekliyor.
              </p>
            </div>
          </div>
        )}

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 lg:gap-10">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              Bu kategoride ürün bulunamadı.
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white mt-24 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Brand Section */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">M</span>
                </div>
                <div>
                  <div className="text-2xl font-light tracking-wider">
                    MODA
                  </div>
                  <div className="text-xs font-light tracking-[0.2em] text-gray-400 uppercase">
                    STORE
                  </div>
                </div>
              </div>
              <p className="text-gray-300 font-light leading-relaxed">
                Zamanötesi tasarımlar, premium kalite ve sürdürülebilir moda. Her detayı sizin için düşünüyoruz.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-6">
              <h3 className="text-lg font-medium text-white">Hızlı Erişim</h3>
              <div className="grid grid-cols-2 gap-4">
                <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm font-light">
                  Kadın Giyim
                </a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm font-light">
                  Erkek Giyim
                </a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm font-light">
                  Aksesuarlar
                </a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm font-light">
                  Yeni Gelenler
                </a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm font-light">
                  İndirimler
                </a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm font-light">
                  Hakkımızda
                </a>
              </div>
            </div>

            {/* Social & Contact */}
            <div className="space-y-6">
              <h3 className="text-lg font-medium text-white">Bizi Takip Edin</h3>
              <div className="flex items-center gap-4">
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.749.097.118.112.221.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001.012.017z"/>
                  </svg>
                </a>
              </div>

              <div className="space-y-2 text-sm text-gray-300 font-light">
                <p>📧 info@modastore.com</p>
                <p>📞 +90 555 123 45 67</p>
                <p>📍 İstanbul, Türkiye</p>
              </div>
            </div>
          </div>

          {/* Bottom section */}
          <div className="pt-8 border-t border-white/10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-400 text-sm font-light">
                © 2024 Moda Store. Tüm hakları saklıdır.
              </p>
              <div className="flex items-center gap-6 text-sm text-gray-400 font-light">
                <a href="#" className="hover:text-white transition-colors">Gizlilik Politikası</a>
                <a href="#" className="hover:text-white transition-colors">Kullanım Koşulları</a>
                <a href="#" className="hover:text-white transition-colors">İletişim</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
