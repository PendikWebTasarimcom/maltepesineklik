export default function Process() {
  const steps = [
    {
      num: '01',
      title: 'Talep ve İlk Görüşme',
      desc: 'WhatsApp veya telefon üzerinden iletişime geçilir. Ürün türü, pencere adedi ve genel beklentiler belirlenir. Yaklaşık zaman dilimleri paylaşılır.',
      detail: 'Ekibimiz talepleri mesai saatleri dışında da yanıtlar; bu sayede kurulum planlaması erken başlar.',
    },
    {
      num: '02',
      title: 'Yerinde Ölçüm',
      desc: 'Eğitimli teknisyenimiz adresinize gelir. Her açıklık ayrı ayrı ölçülür, profil yönü ve duvar yapısı not edilir.',
      detail: 'Ölçüm süresi ortalama 30-45 dakikadır; randevu günü kesin olarak teyit edilir.',
    },
    {
      num: '03',
      title: 'Üretim ve Kalite Kontrolü',
      desc: 'Ölçümler Gebze fabrikasına aktarılır. Ürünler CNC kesim hatları ve özel kalıplarla üretilir; profil et kalınlığı ve ağ gerginliği kontrol edilir.',
      detail: 'Standart üretim süresi 3-5 iş günüdür; acil siparişler talep üzerine hızlandırılabilir.',
    },
    {
      num: '04',
      title: 'Demonte Teslimat',
      desc: 'Ürünler Maltepe adresinize demonte hâlde, koruyucu ambalajla teslim edilir. Nakliye hasarı olmadığı sahada kontrol edilir.',
      detail: 'Teslimat aynı zamanda montaj günü olabilir; ya da müşteri tercihi doğrultusunda farklı günlere bölünür.',
    },
    {
      num: '05',
      title: 'Profesyonel Montaj',
      desc: 'Montaj ekibi ürünleri kurulum kılavuzuna göre sabitler. Açma-kapama, rüzgara karşı direnç ve estetik son kontroller yapılır.',
      detail: 'Çalışma alanı temiz bırakılır; artık ambalaj malzemeleri ekibimiz tarafından götürülür.',
    },
    {
      num: '06',
      title: 'Teslim ve Garanti',
      desc: 'Seri numarası, tarih ve garanti koşullarını içeren yazılı teslim belgesi düzenlenir. Müşteri imzası alınır.',
      detail: '2 yıl parça + 2 yıl işçilik garantisi; hatalı ürün tespitinde ücretsiz değişim yapılır.',
    },
  ];

  return (
    <section id="surec" className="py-16 md:py-24" style={{ backgroundColor: '#f8fdf8' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border"
            style={{ backgroundColor: '#f0f9f0', borderColor: '#83bd81', color: '#404e5e' }}>
            Süreç
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4" style={{ color: '#404e5e' }}>
            Talepten Montaja 6 Adım
          </h2>
          <p className="max-w-2xl mx-auto text-base leading-relaxed" style={{ color: '#5a6a7d' }}>
            Her adım belirli bir sorumluluğa ve çıktıya bağlıdır. Sürecin hangi aşamasında
            olduğunuzu her zaman bilirsiniz.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((s) => (
            <div key={s.num} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 card-hover">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 font-black text-lg"
                  style={{ backgroundColor: '#f0f9f0', color: '#83bd81' }}>
                  {s.num}
                </div>
                <h3 className="font-bold text-base leading-snug mt-2" style={{ color: '#404e5e' }}>{s.title}</h3>
              </div>
              <p className="text-sm leading-relaxed mb-3" style={{ color: '#404e5e' }}>{s.desc}</p>
              <div className="text-xs leading-relaxed p-3 rounded-lg border-l-2"
                style={{ backgroundColor: '#f9fafb', borderLeftColor: '#83bd81', color: '#5a6a7d' }}>
                {s.detail}
              </div>
            </div>
          ))}
        </div>

        {/* Timeline visual */}
        <div className="mt-12 hidden lg:flex items-center justify-between relative px-6">
          <div className="absolute left-6 right-6 top-1/2 h-0.5 bg-gradient-to-r from-[#83bd81] to-[#404e5e] -translate-y-1/2" />
          {steps.map((s, i) => (
            <div key={i} className="relative flex flex-col items-center gap-1">
              <div className="w-8 h-8 rounded-full text-white text-xs font-bold flex items-center justify-center z-10"
                style={{ backgroundColor: i < 3 ? '#83bd81' : '#404e5e' }}>
                {i + 1}
              </div>
              <span className="text-xs font-medium text-center max-w-16" style={{ color: '#5a6a7d' }}>
                {s.title.split(' ')[0]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
