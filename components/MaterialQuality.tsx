import Link from 'next/link';

export default function MaterialQuality() {
  return (
    <section id="malzeme" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border"
            style={{ backgroundColor: '#f0f9f0', borderColor: '#83bd81', color: '#404e5e' }}>
            Malzeme &amp; Kalite
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4" style={{ color: '#404e5e' }}>
            Ürün Kalitesinin Temeli: Malzeme Seçimi
          </h2>
          <p className="max-w-3xl mx-auto text-base leading-relaxed" style={{ color: '#5a6a7d' }}>
            <strong>Fenetre Systems</strong> ürünlerinde kullanılan her hammadde, bağımsız laboratuvar testinden geçirilir.
            Maltepe&apos;nin iklim koşullarına —sahil nemi, yaz sıcaklıkları ve tuz yükü— göre malzeme parametreleri belirlenir.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start mb-14">
          {/* Left */}
          <div>
            <h3 className="text-xl font-bold mb-5" style={{ color: '#404e5e' }}>
              Profil ve Ağ Sistemi
            </h3>
            <p className="text-sm leading-relaxed mb-5" style={{ color: '#5a6a7d' }}>
              Alüminyum profiller EN AW-6063 T5 alaşımından ekstrüzyon yöntemiyle üretilir.
              Duvar kalınlığı 1,2 mm ile 1,5 mm arasında tutulur; bu değer standart bayi ürünlerinin
              yüzde kırkını aşan bir et kalınlığına karşılık gelir. <em>Deniz kıyısı</em> uygulamalarında
              eloksallı yüzey kaplama tercih edilir; toz boya katmanı ise 60–80 mikron arasında tutulur.
            </p>
            <p className="text-sm leading-relaxed mb-6" style={{ color: '#5a6a7d' }}>
              Fiberglas ağlar cam elyaf dokumadan üretilir; esneyen yapısıyla çerçeve deformasyonuna
              uyum sağlar. <u>Paslanmaz çelik ağ</u> seçeneği; yüksek mekanik dayanım gerektiren ya da
              kemirgen hayvanların bulunduğu ortamlar için sunulur.
            </p>

            {/* Material list */}
            <div className="space-y-3">
              <h4 className="font-bold text-sm mb-2" style={{ color: '#404e5e' }}>
                Kullanılan Ana Malzemeler
              </h4>
              <ul className="space-y-2">
                {[
                  { mat: 'Alüminyum profil', spec: 'EN AW-6063 T5, et 1,2–1,5 mm' },
                  { mat: 'Fiberglas ağ', spec: '18×16 göz/inç, 150 g/m²' },
                  { mat: 'Paslanmaz ağ', spec: 'AISI 304, 0,28 mm tel çapı' },
                  { mat: 'Toz boya', spec: 'Polyester, 60–80 μm, RAL renk paleti' },
                  { mat: 'Conta profili', spec: 'EPDM, –40 °C ile +120 °C çalışma aralığı' },
                  { mat: 'Vidalı bağlantı', spec: 'Galvanizli çelik, tuzlu su testi 500 saat' },
                ].map((m) => (
                  <li key={m.mat} className="flex items-start gap-3 text-sm p-3 rounded-lg bg-gray-50">
                    <span className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: '#83bd81' }} />
                    <div>
                      <span className="font-semibold" style={{ color: '#404e5e' }}>{m.mat}:</span>{' '}
                      <span style={{ color: '#5a6a7d' }}>{m.spec}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold" style={{ color: '#404e5e' }}>
              Perde Kumaşları
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: '#5a6a7d' }}>
              Perde sistemlerinde kullanılan kumaşlar; güneş faktörü (openness factor), ışık geçirgenliği
              ve ısıl iletkenlik değerleri test edilmiş teknik tekstillerdir.
              <Link href="/" className="font-semibold underline decoration-[#83bd81]" style={{ color: '#404e5e' }}>
                Honeycomb perde
              </Link>{' '}
              kumaşları için TDUK değeri (termal direnç) standart ölçümle belirlenir.
            </p>

            <div className="overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full">
                <thead>
                  <tr>
                    <th>Perde Türü</th>
                    <th>Kumaş Tipi</th>
                    <th>Işık Kontrolü</th>
                    <th>Alev Standardı</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Plise Perde', 'Polipropilen / PES', '1–14%', 'EN 13501-1'],
                    ['Jaluzi Lamel', 'Alüminyum / Ahşap', '0–100%', 'Alüminyum: M0'],
                    ['Düet Perde', 'Polyester dokuma', '5–30%', 'DIN 4102 B1'],
                    ['Honeycomb', 'Hücresel PES', '3–15%', 'EN 13501-1'],
                    ['Zip Perde', 'Fiberglas PVC', '1–10%', 'EN 13501-1 B'],
                  ].map(([t, k, i, a]) => (
                    <tr key={t}>
                      <td className="font-medium" style={{ color: '#404e5e' }}>{t}</td>
                      <td style={{ color: '#5a6a7d' }}>{k}</td>
                      <td style={{ color: '#5a6a7d' }}>{i}</td>
                      <td style={{ color: '#5a6a7d' }}>{a}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-5 rounded-xl border-l-4" style={{ backgroundColor: '#f0f9f0', borderLeftColor: '#83bd81' }}>
              <h4 className="font-bold text-sm mb-2" style={{ color: '#404e5e' }}>
                Neden Malzeme Kalitesi Önemlidir?
              </h4>
              <ol className="space-y-1.5 text-sm list-decimal list-inside" style={{ color: '#5a6a7d' }}>
                <li>Düşük et kalınlıklı profiller kısa sürede çarpılır, mekanizma tutar.</li>
                <li>Standart dışı ağlar UV altında 2–3 yılda kırılganlaşır.</li>
                <li>Ucuz conta profilleri ısı ile sertleşerek yırtılır, böcek girişine izin verir.</li>
                <li>Yetersiz boya kalınlığı korozyon sürecini hızlandırır.</li>
                <li>Test edilmemiş alev standardı yangın riskini artırır.</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
