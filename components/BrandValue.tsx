import Link from 'next/link';

export default function BrandValue() {
  return (
    <section id="marka-degeri" className="py-16 md:py-24" style={{ backgroundColor: '#f8fdf8' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-5 border"
              style={{ backgroundColor: '#f0f9f0', borderColor: '#83bd81', color: '#404e5e' }}>
              Marka Değeri
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-6 leading-tight" style={{ color: '#404e5e' }}>
              <strong>Fenetre Systems</strong> Neden{' '}
              <Link href="/" className="hover:text-[#83bd81] transition-colors" style={{ color: '#83bd81' }}>
                Sineklik Maltepe
              </Link>{' '}
              Pazarında Fark Yaratır?
            </h2>

            <p className="text-base leading-relaxed mb-5" style={{ color: '#5a6a7d' }}>
              Sektörde on yılı aşan bir üretim geçmişi, tesadüf değil; titizlikle inşa edilmiş bir sürecin
              sonucudur. Fenetre Systems, Gebze&apos;deki üretim tesisinden çıkan her ürünü; tolerans
              paylarını, ağ gerilimini ve profil kalınlığını birer birer denetleyerek sevk eder.
              Bu kontrol mekanizması, montaj sonrası şikâyet oranını sektör ortalamasının çok altında tutar.
            </p>

            <p className="text-base leading-relaxed mb-6" style={{ color: '#5a6a7d' }}>
              <em>Maltepe</em>&apos;nin sahil kesimindeki tuzlu hava, iç mahallelerin nem farkı ve E5 güzergahının
              titreşim etkisi — tüm bu parametreler üretim kararlarına yansıtılır.{' '}
              <u>Bölgeye özgü iklim verileri</u> doğrultusunda profil et kalınlığı ve ağ gramajı belirlenir.
            </p>

            <div className="space-y-4 mb-8">
              {[
                {
                  title: 'Fabrikadan Kapıya',
                  desc: 'Aracı bayi kâr marjı yoktur. Üretici firma doğrudan ölçüm alır, üretir ve teslim eder.',
                },
                {
                  title: 'Belgelenmiş Kalite',
                  desc: 'TS EN 13561 dış güneşlik standardı ve CE uyumlu malzemeler kullanılır.',
                },
                {
                  title: 'Yerinde Ölçüm Zorunluluğu',
                  desc: 'Müşteri ölçümü kabul edilmez; montaj öncesi ekibimiz mutlaka yerinde ölçer.',
                },
                {
                  title: 'Garanti Belgesi',
                  desc: 'Her kurulum için kişisel garanti belgesi düzenlenir; 2 yıl parça, 2 yıl işçilik.',
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4 p-4 rounded-xl bg-white shadow-sm border border-gray-100">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: '#f0f9f0' }}>
                    <svg viewBox="0 0 20 20" fill="#83bd81" className="w-4 h-4">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold text-sm mb-1" style={{ color: '#404e5e' }}>{item.title}</div>
                    <div className="text-sm leading-relaxed" style={{ color: '#5a6a7d' }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — stats & awards */}
          <div className="space-y-6">
            {/* Big stat cards */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { num: '10+', label: 'Yıllık üretim deneyimi', icon: '🏭' },
                { num: '4.800+', label: 'Tamamlanan kurulum', icon: '🔧' },
                { num: '28', label: 'Maltepe mahallesi servis', icon: '📍' },
                { num: '2 Yıl', label: 'Parça + işçilik garantisi', icon: '🛡️' },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl p-5 text-center bg-white shadow-sm border border-gray-100 card-hover">
                  <div className="text-3xl mb-2">{s.icon}</div>
                  <div className="text-2xl font-extrabold" style={{ color: '#83bd81' }}>{s.num}</div>
                  <div className="text-xs font-medium mt-1" style={{ color: '#5a6a7d' }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Quality table */}
            <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-200">
              <div className="px-5 py-3 font-semibold text-sm" style={{ backgroundColor: '#404e5e', color: '#fff' }}>
                Kalite Parametreleri
              </div>
              <table className="w-full">
                <tbody>
                  {[
                    ['Profil malzemesi', 'Alüminyum / UPVC ekstrüzyon'],
                    ['Ağ tipi', 'Fiberglas veya 304 paslanmaz'],
                    ['Ağ göz boyutu', '1.0 × 1.2 mm (standart)'],
                    ['Boya türü', 'Toz boya, 60–80 μm'],
                    ['Ray profilü', '12 mm flanşlı ekstrüzyon'],
                    ['Test standardı', 'CE + TS EN 13561'],
                  ].map(([k, v]) => (
                    <tr key={k}>
                      <td className="font-medium" style={{ color: '#404e5e' }}>{k}</td>
                      <td style={{ color: '#5a6a7d' }}>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
