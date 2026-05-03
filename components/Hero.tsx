import Link from 'next/link';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden hero-gradient"
      aria-label="Ana başlık bölümü"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #83bd81, transparent)' }}
        />
        <div
          className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10 blur-2xl"
          style={{ background: 'radial-gradient(circle, #404e5e, transparent)' }}
        />
        {/* Grid pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#404e5e" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left column */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6 border"
              style={{ backgroundColor: '#f0f9f0', borderColor: '#83bd81', color: '#404e5e' }}>
              <span className="w-2 h-2 rounded-full bg-[#83bd81] animate-pulse inline-block" />
              Fenetre Systems — Türkiye&apos;nin Önde Gelen Markası
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6" style={{ color: '#404e5e' }}>
              <Link href="/" className="hover:text-[#83bd81] transition-colors">
                Maltepe Sineklik
              </Link>
              <span className="block text-3xl md:text-4xl font-semibold mt-2" style={{ color: '#83bd81' }}>
                Çözümlerinde Yeni Standart
              </span>
            </h1>

            <p className="text-lg md:text-xl leading-relaxed mb-4" style={{ color: '#5a6a7d' }}>
              Yıllarca kapı açık yaşamak zorunda kaldığınız sıcak günlerin sonu geldi.{' '}
              <strong style={{ color: '#404e5e' }}>Fenetre Systems</strong> üretim çıkışlı{' '}
              <Link href="/" className="font-semibold underline decoration-[#83bd81]" style={{ color: '#404e5e' }}>
                plise sineklik
              </Link>{' '}
              ve perde sistemleri; Maltepe&apos;nin deniz kokan sokak aralarına kadar ulaşır.
            </p>

            <p className="text-base leading-relaxed mb-8" style={{ color: '#5a6a7d' }}>
              Her ürün profesyonel paketlenerek adrese <em>demonte</em> teslim edilir.{' '}
              Montaj ekibimiz aynı gün kurulumu tamamlar.
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { num: '10+', label: 'Yıl Deneyim' },
                { num: '4.800+', label: 'Tamamlanan Proje' },
                { num: '%98', label: 'Müşteri Memnuniyeti' },
              ].map((s) => (
                <div key={s.label} className="text-center p-3 rounded-xl bg-white shadow-sm border border-gray-100">
                  <div className="text-2xl font-extrabold" style={{ color: '#83bd81' }}>{s.num}</div>
                  <div className="text-xs font-medium mt-0.5" style={{ color: '#5a6a7d' }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href="https://wa.me/905403363873?text=Merhaba%2C%20Maltepe%20sineklik%20fiyat%20teklifi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl text-white font-semibold shadow-lg transition-all hover:opacity-90 hover:shadow-xl"
                style={{ backgroundColor: '#83bd81' }}
                aria-label="WhatsApp üzerinden teklif al"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Ücretsiz Ölçüm Talebi
              </a>
              <a
                href="tel:+905403363873"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold border-2 transition-all hover:bg-[#404e5e] hover:text-white"
                style={{ borderColor: '#404e5e', color: '#404e5e' }}
                aria-label="Hemen ara"
              >
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Hemen Ara
              </a>
            </div>

            {/* Internal links row */}
            <div className="mt-6 flex flex-wrap gap-2 text-sm">
              <span style={{ color: '#5a6a7d' }}>Ürünler:</span>
              {[
                { label: 'Sineklik', href: '#urunler' },
                { label: 'Plise Perde', href: '#urunler' },
                { label: 'Jaluzi Perde', href: '#urunler' },
                { label: 'Zip Perde', href: '#urunler' },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="px-3 py-1 rounded-full border text-xs font-medium transition-colors hover:bg-[#83bd81] hover:text-white hover:border-[#83bd81]"
                  style={{ borderColor: '#83bd81', color: '#404e5e' }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Right column — visual card */}
          <div className="hidden lg:block">
            <div className="relative">
              {/* Main visual card */}
              <div className="rounded-2xl p-8 shadow-2xl border border-gray-100 bg-white">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#f0f9f0' }}>
                    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="#83bd81" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-bold text-lg" style={{ color: '#404e5e' }}>Neden Fenetre Systems?</div>
                    <div className="text-sm" style={{ color: '#5a6a7d' }}>7 ürün, 1 çözüm noktası</div>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    { icon: '🏭', text: 'Yerli üretim, uluslararası malzeme standardı' },
                    { icon: '🚚', text: 'Maltepe geneli demonte teslim + montaj dahil' },
                    { icon: '📐', text: 'Yerinde ölçüm, özel kesim, tam uyum' },
                    { icon: '🔧', text: '2 yıl parça + işçilik garantisi' },
                    { icon: '📞', text: 'Haftasonu dahil teknik destek hattı' },
                    { icon: '💳', text: 'Esnek ödeme seçenekleri mevcut' },
                  ].map((item) => (
                    <div key={item.text} className="flex items-start gap-3 p-3 rounded-xl" style={{ backgroundColor: '#f9fafb' }}>
                      <span className="text-xl flex-shrink-0 mt-0.5">{item.icon}</span>
                      <span className="text-sm leading-snug" style={{ color: '#404e5e' }}>{item.text}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 rounded-xl border-l-4" style={{ backgroundColor: '#f0f9f0', borderLeftColor: '#83bd81' }}>
                  <p className="text-sm font-medium" style={{ color: '#404e5e' }}>
                    &ldquo;Maltepe&apos;nin 28 mahallesine servis veriyoruz. Aynı gün ölçüm mümkün.&rdquo;
                  </p>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-[#83bd81] text-white rounded-full px-4 py-2 text-sm font-bold shadow-lg">
                Montaj Dahil ✓
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
