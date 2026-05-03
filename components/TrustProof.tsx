import Link from 'next/link';

const reviews = [
  {
    name: 'Ahmet K.',
    location: 'Maltepe / Cevizli',
    rating: 5,
    text: 'Balkon kapısına plise sineklik yaptırdım. Ölçüm gün içinde yapıldı, ürün 4 günde geldi. Montaj 45 dakika sürdü. Görünmez sistemi gerçekten çok estetik.',
    product: 'Plise Sineklik',
    date: 'Mart 2025',
  },
  {
    name: 'Fatma S.',
    location: 'Maltepe / Altayçeşme',
    rating: 5,
    text: 'Tüm odaların perdelerini değiştirdik. Honeycomb perde ile yazın klima masrafı gözle görülür azaldı. Ekip son derece profesyoneldi.',
    product: 'Honeycomb Perde',
    date: 'Şubat 2025',
  },
  {
    name: 'Murat D.',
    location: 'Maltepe / Küçükyalı',
    rating: 5,
    text: 'Terasa zip perde kuruldu. Deniz tarafından gelen rüzgarda hiç titreşmiyor. Komşularım da sormaya başladı firma olarak tavsiye ediyorum.',
    product: 'Zip Perde',
    date: 'Ocak 2025',
  },
  {
    name: 'Zeynep B.',
    location: 'Maltepe / Bağlarbaşı',
    rating: 5,
    text: 'Jaluzi perdeler için iki farklı firmadan teklif aldım. Fenetre Systems hem fiyat hem de ürün kalitesi açısından çok daha uygundu.',
    product: 'Jaluzi Perde',
    date: 'Aralık 2024',
  },
];

export default function TrustProof() {
  return (
    <section id="guven" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border"
            style={{ backgroundColor: '#f0f9f0', borderColor: '#83bd81', color: '#404e5e' }}>
            Müşteri Yorumları
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4" style={{ color: '#404e5e' }}>
            Maltepe&apos;den Gerçek Deneyimler
          </h2>
          <p className="max-w-2xl mx-auto text-base leading-relaxed" style={{ color: '#5a6a7d' }}>
            Kurulum tamamlandıktan 30 gün sonra müşterilerimize kısa bir geri bildirim formu gönderiyoruz.
            Aşağıdaki yorumlar bu süreçten derlendi.
          </p>
        </div>

        {/* Reviews grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-14">
          {reviews.map((r) => (
            <div key={r.name} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 card-hover">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="font-bold" style={{ color: '#404e5e' }}>{r.name}</div>
                  <div className="text-xs" style={{ color: '#5a6a7d' }}>{r.location}</div>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <svg key={i} viewBox="0 0 20 20" fill="#83bd81" className="w-4 h-4">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
              <p className="text-sm leading-relaxed mb-3" style={{ color: '#404e5e' }}>{r.text}</p>
              <div className="flex items-center justify-between text-xs" style={{ color: '#5a6a7d' }}>
                <span className="px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: '#f0f9f0', color: '#83bd81' }}>
                  {r.product}
                </span>
                <span>{r.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { icon: '🏆', label: '4.9 / 5.0', sub: 'Ortalama Puan' },
            { icon: '💬', label: '320+', sub: 'Doğrulanmış Yorum' },
            { icon: '🔄', label: '%96', sub: 'Tekrar Başvuru Oranı' },
            { icon: '📞', label: '%98', sub: 'Çözüm İlk Aramada' },
          ].map((b) => (
            <div key={b.label} className="text-center p-5 rounded-2xl border border-gray-100 bg-white shadow-sm">
              <div className="text-3xl mb-2">{b.icon}</div>
              <div className="text-xl font-extrabold" style={{ color: '#404e5e' }}>{b.label}</div>
              <div className="text-xs mt-1" style={{ color: '#5a6a7d' }}>{b.sub}</div>
            </div>
          ))}
        </div>

        {/* Internal link strip */}
        <div className="p-5 rounded-2xl text-center" style={{ backgroundColor: '#f0f9f0' }}>
          <p className="text-sm font-medium mb-3" style={{ color: '#404e5e' }}>
            <Link href="/" className="font-bold" style={{ color: '#83bd81' }}>Sineklik Maltepe</Link>
            {' '}konusunda daha fazla bilgi almak için ürün sayfalarını inceleyebilirsiniz:
          </p>
          <div className="flex flex-wrap justify-center gap-2 text-sm">
            {[
              'Plise Sineklik',
              'Plise Perde',
              'Düet Perde',
              'Honeycomb Perde',
              'Zip Perde',
            ].map((name) => (
              <Link
                key={name}
                href="/"
                className="px-3 py-1.5 rounded-lg font-semibold text-white text-xs transition-all hover:opacity-90"
                style={{ backgroundColor: '#404e5e' }}
              >
                {name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
