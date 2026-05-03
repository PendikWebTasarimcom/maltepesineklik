import Link from 'next/link';

const neighborhoods = [
  {
    name: 'Cevizli',
    desc: 'Yüksek katlı konut projelerinin yoğun olduğu bu mahallede plise sineklik ve jaluzi perde talebi öne çıkmaktadır.',
    market: 'Konut / Rezidans',
  },
  {
    name: 'Altayçeşme',
    desc: 'Ataşehir sınırına yakın bu bölge, hem bireysel konut hem de küçük ofis yapısına sahiptir. Düet perde sıkça tercih edilir.',
    market: 'Konut / Ofis',
  },
  {
    name: 'Bağlarbaşı',
    desc: 'Tarihi doku ve yeni yapıların bir arada bulunduğu mahallede özel ölçülü çerçeve sistemleri devreye girer.',
    market: 'Karma Yapı',
  },
  {
    name: 'Küçükyalı',
    desc: 'Sahil hattına paralel konumdaki bu bölgede tuz ve nem etkisine dayanıklı malzeme seçimi kritiktir. Zip perde en çok bu alanda uygulanır.',
    market: 'Sahil / Konut',
  },
  {
    name: 'İdealtepe',
    desc: 'Sıkışık kentsel doku içinde standart dışı pencere geometrileri yaygındır. Özel kesim üretim altyapımız bu bölgede öne çıkmaktadır.',
    market: 'Kentsel Konut',
  },
  {
    name: 'Gülsuyu',
    desc: 'Eğimli arazide konumlanan yapılarda rüzgar yüküne dayanıklı sistemler tercih edilir. Zip perde uygulamaları burada da artmaktadır.',
    market: 'Konut',
  },
  {
    name: 'Maltepe Merkez',
    desc: 'E5 güzergâhına yakın gürültü bölgesinde honeycomb perde hem ısı hem akustik konfor sağlar.',
    market: 'Merkezi Konut',
  },
  {
    name: 'Girne',
    desc: 'Köklü yerleşim düzeniyle sakin bir yapıya sahiptir. Standart sineklik ve plise sineklik en yaygın ürünlerdir.',
    market: 'Konut',
  },
  {
    name: 'Zümrütevler',
    desc: 'Toplu konut bloklarında aynı anda çok sayıda proje yürütülür; toplu sipariş avantajı sunulmaktadır.',
    market: 'Toplu Konut',
  },
];

export default function ServiceAreas() {
  return (
    <section id="hizmet-bolgeler" className="py-16 md:py-24" style={{ backgroundColor: '#f8fdf8' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border"
            style={{ backgroundColor: '#f0f9f0', borderColor: '#83bd81', color: '#404e5e' }}>
            Hizmet Bölgeleri
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4" style={{ color: '#404e5e' }}>
            <Link href="/" style={{ color: '#404e5e' }} className="hover:text-[#83bd81]">
              Maltepe Sineklik
            </Link>{' '}
            Hizmet Haritası
          </h2>
          <p className="max-w-3xl mx-auto text-base leading-relaxed" style={{ color: '#5a6a7d' }}>
            Maltepe, İstanbul&apos;un Anadolu yakasında Marmara kıyısına uzanan, yaklaşık 500.000 nüfuslu bir ilçedir.
            28 mahalleden oluşan bu geniş alanda her konut tipine ve mimari dokuya uygun çözümler sunulur.
            Ekibimiz ilçenin tüm noktalarına ulaşır; uzak mahalleler için ek nakliye ücreti alınmaz.
          </p>
        </div>

        {/* Neighborhood grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {neighborhoods.map((n) => (
            <div key={n.name} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm card-hover">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-base" style={{ color: '#404e5e' }}>
                  <strong>{n.name}</strong>
                </h3>
                <span className="text-xs px-2 py-0.5 rounded-full font-medium ml-2 flex-shrink-0"
                  style={{ backgroundColor: '#f0f9f0', color: '#83bd81' }}>
                  {n.market}
                </span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: '#5a6a7d' }}>{n.desc}</p>
            </div>
          ))}
        </div>

        {/* Adjacent areas */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-8">
          <h3 className="text-xl font-bold mb-4" style={{ color: '#404e5e' }}>
            Çevre İlçelere Uzanan Hizmet
          </h3>
          <p className="text-sm leading-relaxed mb-5" style={{ color: '#5a6a7d' }}>
            Maltepe dışına taşan talepler de karşılanır. Kartal, Pendik, Kadıköy ve Ataşehir&apos;e
            düzenli servis verilmektedir. Tuzla, Sultanbeyli ve Sancaktepe için ön görüşme yapılmasını
            öneririz; uzaklık durumuna göre planlanır.
          </p>

          {/* Adjacent table */}
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full">
              <thead>
                <tr>
                  <th>İlçe</th>
                  <th>Mesafe (Maltepe Merkez)</th>
                  <th>Servis Durumu</th>
                  <th>Ek Ücret</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Kartal', '~5 km', 'Aktif', 'Yok'],
                  ['Pendik', '~12 km', 'Aktif', 'Yok'],
                  ['Kadıköy', '~18 km', 'Aktif', 'Yok'],
                  ['Ataşehir', '~8 km', 'Aktif', 'Yok'],
                  ['Tuzla', '~25 km', 'Talebe Göre', 'Görüşme gerekir'],
                  ['Sultanbeyli', '~20 km', 'Talebe Göre', 'Görüşme gerekir'],
                ].map(([i, m, d, u]) => (
                  <tr key={i}>
                    <td className="font-semibold" style={{ color: '#404e5e' }}>{i}</td>
                    <td style={{ color: '#5a6a7d' }}>{m}</td>
                    <td>
                      <span className="text-xs px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: d === 'Aktif' ? '#f0f9f0' : '#fff8f0',
                          color: d === 'Aktif' ? '#83bd81' : '#f0a060',
                        }}>
                        {d}
                      </span>
                    </td>
                    <td style={{ color: '#5a6a7d' }}>{u}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Market share note */}
        <div className="grid md:grid-cols-3 gap-5">
          {[
            {
              title: 'Konut Yoğunluğu',
              value: '~180.000',
              sub: 'Maltepe\'deki toplam konut birimi tahmini',
              icon: '🏠',
            },
            {
              title: 'Yıllık Yenileme Talebi',
              value: '%8–12',
              sub: 'Konutların yıllık sineklik / perde yenileme oranı',
              icon: '📈',
            },
            {
              title: 'Fenetre Systems Payı',
              value: 'Büyüyor',
              sub: 'Her yıl artan proje sayısıyla pazar payı genişliyor',
              icon: '🎯',
            },
          ].map((m) => (
            <div key={m.title} className="bg-white rounded-2xl p-6 text-center border border-gray-100 shadow-sm">
              <div className="text-4xl mb-3">{m.icon}</div>
              <div className="text-2xl font-extrabold mb-1" style={{ color: '#83bd81' }}>{m.value}</div>
              <div className="font-semibold text-sm mb-1" style={{ color: '#404e5e' }}>{m.title}</div>
              <div className="text-xs" style={{ color: '#5a6a7d' }}>{m.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
