export default function Expertise() {
  return (
    <section id="deneyim" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border"
            style={{ backgroundColor: '#f0f9f0', borderColor: '#83bd81', color: '#404e5e' }}>
            Deneyim &amp; Uzmanlık
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4" style={{ color: '#404e5e' }}>
            Bir Kurulumun Arkasında Ne Var?
          </h2>
          <p className="max-w-2xl mx-auto text-base leading-relaxed" style={{ color: '#5a6a7d' }}>
            Doğru kurulum; yalnızca ürünün takılmasından ibaret değildir. Ölçüm hassasiyeti,
            profil yönü, ağ gerginliği ve son çerçeve kapama torku — bunların her biri ayrı
            bir teknik bilgi gerektirir.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {[
            {
              icon: '📐',
              title: 'Hassas Ölçüm',
              desc: 'Her açıklık milimetre hassasiyetle ölçülür. 2 mm\'yi aşan sapma yeniden ölçüm gerektirir.',
            },
            {
              icon: '⚙️',
              title: 'Teknik Montaj',
              desc: 'Montaj ekibimiz yılda en az 40 saatlik ürün eğitimi alır; yeni sistemleri uygulama öncesi laboratuvarda pratik yapar.',
            },
            {
              icon: '🔍',
              title: 'Son Kontrol',
              desc: 'Kurulum tamamlandıktan sonra açma-kapama testi, hava sızdırmazlık kontrolü ve estetik denetim yapılır.',
            },
            {
              icon: '📋',
              title: 'Teslim Belgesi',
              desc: 'Ürün özellikleri, seri numarası ve garanti bilgisi içeren yazılı teslim belgesi imzalanarak müşteriye bırakılır.',
            },
          ].map((item) => (
            <div key={item.title} className="p-6 rounded-2xl border border-gray-100 bg-white shadow-sm card-hover text-center">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="font-bold text-base mb-2" style={{ color: '#404e5e' }}>{item.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#5a6a7d' }}>{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Expertise table */}
        <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-200">
          <div className="px-6 py-4 flex items-center gap-3" style={{ backgroundColor: '#404e5e' }}>
            <span className="text-white font-semibold">Uzmanlık Alanı Karşılaştırması</span>
            <span className="ml-auto text-xs text-gray-300">Fenetre Systems vs. Genel Bayiler</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th>Kriter</th>
                  <th>Fenetre Systems</th>
                  <th>Genel Bayi</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Yerinde ölçüm zorunlu mu?', '✓ Her projede', 'Genelde hayır'],
                  ['Üretim takip numarası', '✓ Her ürüne özel', 'Yok'],
                  ['Montaj sonrası kontrol', '✓ 6 nokta checklist', 'Yüzeysel'],
                  ['Garanti belgesi', '✓ Yazılı, imzalı', 'Sözlü'],
                  ['Teknik servis hızı', '48 saat içinde', '1–2 hafta'],
                  ['Özel geometri üretimi', '✓ Trapez, eğik', 'Sınırlı'],
                ].map(([k, v1, v2]) => (
                  <tr key={k}>
                    <td className="font-medium" style={{ color: '#404e5e' }}>{k}</td>
                    <td className="font-semibold" style={{ color: '#83bd81' }}>{v1}</td>
                    <td style={{ color: '#5a6a7d' }}>{v2}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
