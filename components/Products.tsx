import Link from 'next/link';

const products = [
  {
    slug: 'sineklik',
    name: 'Sineklik',
    emoji: '🪟',
    shortDesc: 'Klasik çerçeve sistemi, her pencere ve kapıya uyar.',
    desc: 'Alüminyum profil ve fiberglas ağdan üretilen standart sineklik; nem, korozyon ve UV ışınlarına karşı uzun ömürlü bir bariyer oluşturur. Maltepe\'nin deniz nemine dayanıklı özel profilleriyle üretilir. Boyalı ya da eloksallı yüzey seçenekleri, mevcut doğrama rengiyle tam uyum sağlar.',
    features: ['Sabit montaj sistemi', 'Alüminyum ekstrüzyon çerçeve', 'Fiberglas veya paslanmaz ağ', 'UV dayanımlı boya'],
    color: '#f0f9f0',
    borderColor: '#83bd81',
  },
  {
    slug: 'plise-sineklik',
    name: 'Plise Sineklik',
    emoji: '🔄',
    shortDesc: 'Akordeon katlama, kullanmadığında gözden kaybolur.',
    desc: 'Plise sineklik, yay mekanizmalı katlanır yapısıyla hem pencere hem de kapılara kusursuz entegre olur. Kapalı konumdayken ağ tamamen toplanır; bu özellik estetik kaygısı yüksek yaşam alanları için perde sistemine alternatif üstün bir çözüm sunar. Düşük bakım gereksinimi ve sessiz çalışma mekanizması öne çıkan avantajlar arasındadır.',
    features: ['Çift yönlü hareket', 'Yay destekli geri dönüş', 'Beyaz / antrasit / kahverengi seçenek', 'Nem geçirmez kanallar'],
    color: '#f0f4ff',
    borderColor: '#6b7fe0',
  },
  {
    slug: 'plise-perde',
    name: 'Plise Perde',
    emoji: '🎭',
    shortDesc: 'Işık geçirgenliği ayarlanabilir, zarif görünüm.',
    desc: 'Plise perde; mimari çizgilerle bütünleşen akordeon katlı perde sistemidir. Güneş ışığını dağıtarak kamaştırıcı yansımaları bertaraf eder; aynı zamanda mahremiyet sağlar. Yüksek eğimli çatı camları ve trapez pencereler dahil standart dışı geometrik açıklıklara özel üretim yapılabilir.',
    features: ['Işık filtreli kumaş seçenekleri', 'Top-down / bottom-up hareket', 'Eğimli pencere uyumu', '50+ renk seçeneği'],
    color: '#fff8f0',
    borderColor: '#f0a060',
  },
  {
    slug: 'jaluzi-perde',
    name: 'Jaluzi Perde',
    emoji: '📊',
    shortDesc: 'Klasik lamel yapı, ışık ve gizliliği dengeler.',
    desc: 'Alüminyum ya da ahşap lamellerden üretilen jaluzi perde; açı kontrolüyle ışık miktarını hassas biçimde düzenler. Ofis, çocuk odası ve salon gibi farklı kullanım senaryolarına uygun 16 mm ile 50 mm lamel genişliği seçenekleri mevcuttur. Maltepe\'nin yüksek katlı konut bloklarında güneş kontrolü için en çok tercih edilen çözümler arasında yer alır.',
    features: ['16 / 25 / 50 mm lamel eni', 'Alüminyum veya ahşap lamel', 'El kumandalı veya motorlu', 'Kolay temizlik yüzeyi'],
    color: '#f9f0ff',
    borderColor: '#a060f0',
  },
  {
    slug: 'duet-perde',
    name: 'Düet Perde',
    emoji: '🌓',
    shortDesc: 'Şeffaf ve opak bantlar, tek dokunuşla değişir.',
    desc: 'Düet perde — zebra perde olarak da bilinir — şeffaf ve opak polyester bantların alternatif diziliminden oluşur. Bantlar kaydırılarak tam karartma ya da tam şeffaflık arasında sonsuz geçiş sağlanır. Maltepe yalı ve sahil konutlarının manzara dostu pencerelerinde sıkça tercih edilmektedir.',
    features: ['Şeffaf / opak bant çiftli yapı', 'Zincirsiz veya zincirli hareket', 'Motorlu otomasyon desteği', 'Alev geciktirici kumaş opsiyonu'],
    color: '#f0f9ff',
    borderColor: '#60a0f0',
  },
  {
    slug: 'honeycomb-perde',
    name: 'Honeycomb Perde',
    emoji: '🔶',
    shortDesc: 'Petek hücre yapısı, ısı ve ses yalıtımı sağlar.',
    desc: 'Honeycomb perde; arı peteği formundaki hücresel yapısı sayesinde pencere camı ile oda arasında hava tamponu oluşturur. Bu katmanlaşma ısı kaybını ciddi ölçüde azaltır ve akustik konforu artırır. Maltepe\'nin E5 Karayolu çevresi ile tramvay güzergahı boyunca gürültü sorununu azaltmak amacıyla yoğun talep gören ürün sınıfındandır.',
    features: ['Tek veya çift katmanlı hücre', 'TDBU (yukarı-aşağı çift yön)', 'Isı yalıtım katsayısı düşürür', 'Gün ışığı filtreli veya karartmalı'],
    color: '#fffdf0',
    borderColor: '#f0c040',
  },
  {
    slug: 'zip-perde',
    name: 'Zip Perde',
    emoji: '🛡️',
    shortDesc: 'Dış cephe güneş kontrolü, rüzgar ve yağmura dayanıklı.',
    desc: 'Zip perde; alüminyum ray sistemi içinde kılavuzlanan fermuarlı kenar profiliyle rüzgarda bile titreşmeden yüzde yüz güneş kontrolü sağlar. Terrace, balkon ve pergola uygulamalarında dış cephe güneş perdesi olarak konumlandırılır. Maltepe\'nin Marmara denizinden esen kuvvetli rüzgarlarında standart dış gölgelik sistemlere kıyasla çok daha kararlı çalışır.',
    features: ['Fermuar kılavuzlu ray sistemi', 'Rüzgar hızı: 120 km/s\'ye kadar', 'Motorlu veya el kumandalı', 'PVC veya fiberglas kumaş'],
    color: '#f0fdf4',
    borderColor: '#40a060',
  },
];

export default function Products() {
  return (
    <section id="urunler" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border"
            style={{ backgroundColor: '#f0f9f0', borderColor: '#83bd81', color: '#404e5e' }}>
            Ürün Kataloğu
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4" style={{ color: '#404e5e' }}>
            <Link href="/" className="hover:text-[#83bd81] transition-colors">
              Sineklik
            </Link>{' '}
            &amp;{' '}
            <Link href="/" className="hover:text-[#83bd81] transition-colors">
              Maltepe Sineklik
            </Link>{' '}
            Ürün Yelpazesi
          </h2>
          <p className="max-w-3xl mx-auto text-lg" style={{ color: '#5a6a7d' }}>
            Fenetre Systems çatısı altında üretilen yedi farklı sistem, Maltepe&apos;nin
            konut dokusuna ve iklim koşullarına göre özelleştirilmiş çözümler sunar.
          </p>
        </div>

        {/* Product grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <article
              key={p.slug}
              id={`urun-${p.slug}`}
              className="rounded-2xl p-6 border-2 card-hover transition-all"
              style={{ backgroundColor: p.color, borderColor: p.borderColor + '40' }}
            >
              <div className="flex items-start gap-3 mb-4">
                <div className="text-3xl flex-shrink-0">{p.emoji}</div>
                <div>
                  <h3 className="text-xl font-bold leading-tight" style={{ color: '#404e5e' }}>
                    <Link href="/" style={{ color: '#404e5e' }} className="hover:text-[#83bd81]">
                      {p.name}
                    </Link>
                  </h3>
                  <p className="text-sm font-medium mt-0.5" style={{ color: '#5a6a7d' }}>{p.shortDesc}</p>
                </div>
              </div>

              <p className="text-sm leading-relaxed mb-5" style={{ color: '#404e5e' }}>{p.desc}</p>

              <div className="mb-5">
                <div className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: '#5a6a7d' }}>
                  Özellikler
                </div>
                <ul className="space-y-1.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm" style={{ color: '#404e5e' }}>
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: p.borderColor }} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={`https://wa.me/905403363873?text=Merhaba%2C%20${encodeURIComponent(p.name)}%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
                style={{ backgroundColor: '#404e5e' }}
                aria-label={`${p.name} için fiyat teklifi al`}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Fiyat Teklifi Al
              </a>
            </article>
          ))}
        </div>

        {/* Comparison table */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold mb-6 text-center" style={{ color: '#404e5e' }}>
            Ürün Karşılaştırma Tablosu
          </h3>
          <div className="overflow-x-auto rounded-2xl shadow-sm border border-gray-200">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th>Ürün</th>
                  <th>Kullanım Alanı</th>
                  <th>Isı Yalıtımı</th>
                  <th>Böcek Önleme</th>
                  <th>Güneş Kontrolü</th>
                  <th>Motorlu Seçenek</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>Sineklik</strong></td><td>Pencere / Kapı</td><td>—</td><td>✓✓✓</td><td>—</td><td>—</td></tr>
                <tr><td><strong>Plise Sineklik</strong></td><td>Pencere / Kapı</td><td>—</td><td>✓✓✓</td><td>—</td><td>Opsiyonel</td></tr>
                <tr><td><strong>Plise Perde</strong></td><td>İç mekan</td><td>✓</td><td>—</td><td>✓✓</td><td>Opsiyonel</td></tr>
                <tr><td><strong>Jaluzi Perde</strong></td><td>İç mekan</td><td>—</td><td>—</td><td>✓✓✓</td><td>Opsiyonel</td></tr>
                <tr><td><strong>Düet Perde</strong></td><td>İç mekan</td><td>—</td><td>—</td><td>✓✓</td><td>Opsiyonel</td></tr>
                <tr><td><strong>Honeycomb Perde</strong></td><td>İç mekan</td><td>✓✓✓</td><td>—</td><td>✓✓</td><td>Opsiyonel</td></tr>
                <tr><td><strong>Zip Perde</strong></td><td>Dış cephe</td><td>✓✓</td><td>—</td><td>✓✓✓</td><td>Standart</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
