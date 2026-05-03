import Link from 'next/link';

const applications = [
  {
    title: 'Yüksek Katlı Konut Balkonları',
    icon: '🏢',
    color: '#f0f9f0',
    border: '#83bd81',
    desc: 'Maltepe\'nin rezidans bloklarında zip perde ve honeycomb kombinasyonu uygulandı. Hem güneş kontrolü hem akustik konfor sağlandı.',
    tags: ['Zip Perde', 'Honeycomb'],
  },
  {
    title: 'Sahil Konutu Pencereleri',
    icon: '🌊',
    color: '#f0f4ff',
    border: '#6b7fe0',
    desc: 'Küçükyalı sahil hattında; tuz-neme dayanıklı eloksallı profil plise sineklik. Deniz manzarası engellenmeden böcek önleme sağlandı.',
    tags: ['Plise Sineklik', 'Eloksallı Profil'],
  },
  {
    title: 'Ofis & Ticari Alan',
    icon: '🏬',
    color: '#fff8f0',
    border: '#f0a060',
    desc: 'Altayçeşme iş merkezinde jaluzi perde ile güneş açısına göre ışık kontrolü. Parlama sorunu giderildi, görsel konfor iyileşti.',
    tags: ['Jaluzi Perde', 'Motorlu Sistem'],
  },
  {
    title: 'Villa Terasları',
    icon: '🏡',
    color: '#f9f0ff',
    border: '#a060f0',
    desc: 'Bağlarbaşı villa projelerinde pergola altına zip perde kuruldu; yağmur ve rüzgar koruması ile yazlık kullanım süresi uzadı.',
    tags: ['Zip Perde', 'Dış Cephe'],
  },
  {
    title: 'Trapez Çatı Pencereleri',
    icon: '🔻',
    color: '#fffdf0',
    border: '#f0c040',
    desc: 'Eğimli çatı pencerelerinde plise perde özel açı kesimli üretimle mükemmel uyum sağladı. Standart ürünlerin uyamadığı geometri çözüldü.',
    tags: ['Plise Perde', 'Özel Kesim'],
  },
  {
    title: 'Toplu Konut Projeleri',
    icon: '🏘️',
    color: '#f0fdf4',
    border: '#40a060',
    desc: 'Zümrütevler toplu konut sitesinde 80 daire için eş zamanlı plise sineklik uygulaması. Proje 5 günde tamamlandı.',
    tags: ['Plise Sineklik', 'Toplu Proje'],
  },
];

export default function Gallery() {
  return (
    <section id="uygulamalar" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border"
            style={{ backgroundColor: '#f0f9f0', borderColor: '#83bd81', color: '#404e5e' }}>
            Uygulama Örnekleri
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4" style={{ color: '#404e5e' }}>
            Maltepe&apos;de Gerçekleştirilen Projeler
          </h2>
          <p className="max-w-2xl mx-auto text-base leading-relaxed" style={{ color: '#5a6a7d' }}>
            Her bölgenin mimari dokusu ve iklim koşulları farklıdır.{' '}
            <Link href="/" className="font-semibold underline decoration-[#83bd81]" style={{ color: '#404e5e' }}>
              Sineklik Maltepe
            </Link>{' '}
            hizmeti bu farkları gözetecek biçimde özelleştirilir.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {applications.map((app) => (
            <div
              key={app.title}
              className="rounded-2xl p-6 border-2 card-hover"
              style={{ backgroundColor: app.color, borderColor: app.border + '50' }}
            >
              <div className="text-4xl mb-4">{app.icon}</div>
              <h3 className="font-bold text-base mb-2" style={{ color: '#404e5e' }}>{app.title}</h3>
              <p className="text-sm leading-relaxed mb-4" style={{ color: '#5a6a7d' }}>{app.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {app.tags.map((tag) => (
                  <Link
                    key={tag}
                    href="/"
                    className="px-2.5 py-1 rounded-full text-xs font-semibold transition-all hover:opacity-80"
                    style={{ backgroundColor: app.border + '20', color: '#404e5e', border: `1px solid ${app.border}` }}
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Stats row */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl"
          style={{ backgroundColor: '#f8fdf8' }}>
          {[
            { val: '6', label: 'Farklı uygulama tipi' },
            { val: '28', label: 'Maltepe mahallesi' },
            { val: '4.800+', label: 'Tamamlanan proje' },
            { val: '3–5', label: 'Gün üretim süresi' },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-2xl font-extrabold" style={{ color: '#83bd81' }}>{s.val}</div>
              <div className="text-xs mt-1" style={{ color: '#5a6a7d' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
