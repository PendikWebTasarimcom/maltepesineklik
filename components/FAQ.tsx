'use client';
import { useState } from 'react';
import Link from 'next/link';

const faqs = [
  {
    q: 'Maltepe\'de sineklik montajı için en uygun zaman nedir?',
    a: 'İlkbaharın başı —Mart ve Nisan— en verimli dönemdir. Bu aylarda sivrisinek sezonunun henüz başlamamış olması, randevu yoğunluğunun düşük seyretmesini sağlar; dolayısıyla bekleme süresi en azdır. Yaz ortasında talep pik yapar ve randevu almak 1–2 haftayı bulabilir. Kış ayları ise hem daha hızlı hem de daha ekonomik olabilir; mevsimsel kampanyalar bu dönemde devreye girer.',
    category: 'Genel',
  },
  {
    q: 'Plise sineklik ile sabit çerçeve sistemi arasında hangisini tercih etmeliyim?',
    a: 'Karar iki faktöre bağlıdır: kullanım sıklığı ve estetik öncelik. Günde birden fazla kez açılıp kapanan kapı ve pencerelerde plise sineklik daha ergonomik çalışır; akordeon katlı yapısı kullanılmadığı anlarda neredeyse görünmez. Buna karşın sabit çerçeve sistemi, nadiren açılan ya da yalnızca hava sirkülasyonu amacıyla kullanılan pencerelerde daha ekonomik bir tercihtir. Her iki tip de Maltepe\'nin nem koşullarına dayanıklı malzemelerle üretilir.',
    category: 'Ürün',
  },
  {
    q: 'Maltepe\'deki tuzlu deniz havası sinekliği olumsuz etkiler mi?',
    a: 'Sahile yakın konumlar —Küçükyalı, İdealtepe çevresi— için bu soru özellikle önemlidir. Standart toz boyalı alüminyum profiller, 500 saatlik tuz spreyi testini geçen malzemelerden üretilir. Ancak Marmara\'ya bakan balkon ve teraslar için eloksallı profil seçeneği daha uzun ömürlü bir çözümdür. Montaj sonrası yılda bir ince bir sileceğe ıslatılmış bezle profil yüzeylerini silmek ömrü uzatır.',
    category: 'Malzeme',
  },
  {
    q: 'Ölçüm için evde bulunmam zorunlu mu?',
    a: 'Evet, ölçüm ziyareti sırasında evin yetkilisinin bulunması gerekir. Teknisyen; duvar yapısını, profil montaj yönünü ve doğrama durumunu değerlendirirken bazı sorular sorar. Kiracı iseniz ve ev sahibiyle koordinasyon güçtür, bunu önceden belirtmenizi öneririz; randevu saatinin uygun bir zaman dilimine taşınmasına yardımcı oluruz.',
    category: 'Süreç',
  },
  {
    q: 'Montaj için evi boşaltmam gerekir mi?',
    a: 'Hayır. Montaj ekibi yalnızca ilgili pencere ve kapıların yakınında çalışır; evin geri kalanı normal kullanımda kalabilir. Çocuklar ve evcil hayvanlar için montaj sırasında ilgili odanın geçici olarak boşaltılması yeterlidir. Ekibimiz çalışma bittikten sonra alanı temizleyerek ayrılır.',
    category: 'Süreç',
  },
  {
    q: 'Garanti kapsamı neler içeriyor?',
    a: 'İki yıllık parça garantisi: ürünün orijinal bileşenlerinin (profil, ağ, mekanizma) normal kullanımda bozulması durumunda ücretsiz değiştirilmesini kapsar. İki yıllık işçilik garantisi: yanlış montajdan kaynaklanan durum ve deformasyonları içerir. Dışarıdan gelen darbeler, kasıtlı hasar ve aşırı hava koşullarına bağlı mekanik arızalar garanti kapsamı dışındadır.',
    category: 'Garanti',
  },
  {
    q: 'Zip perde ile dış cephe jaluzi arasındaki temel ayrım nedir?',
    a: 'Zip perde, fermuar kılavuzlu ray sistemi sayesinde rüzgarda titreşmeden konumunu korur; 120 km/s\'e kadar rüzgar yüküne dayanımı test edilmiştir. Dış cephe jaluzi ise lamel açısıyla ışık kontrolü sağlar; ancak kuvvetli rüzgarda lamel titreşmesi ve gürültüsü yaşanabilir. Maltepe\'nin Marmara\'ya açık balkon ve teraslarında zip perde genellikle daha uygun performans sergiler.',
    category: 'Ürün',
  },
  {
    q: 'Balkon kapısına plise sineklik takılabilir mi?',
    a: 'Evet. Sürgülü, tek kanatlı veya çift kanatlı balkon kapılarına plise sineklik uygulanabilir. Kapı genişliğinin 1,2 metreyi aşması durumunda çift kanat (birleşik plise) sistemi tercih edilir; her iki kanat ortadan toplanır. Açılıp kapanma yönü kapı kullanımına göre ayarlanır; sağdan veya soldan toplanma seçenekleri mevcuttur.',
    category: 'Ürün',
  },
  {
    q: 'Perde renklerini seçme konusunda yardım alabilir miyim?',
    a: 'Evet. Talep edilmesi durumunda montaj ziyaretinde kumaş ve renk kataloğu getirilir. Mekânın aydınlatma düzeyine, mobilya renklerine ve doğal ışık yönüne göre birkaç öneri sunulur. Nihai tercih her zaman müşteriye aittir; üretim onaylı sipariş olmadan başlamaz.',
    category: 'Genel',
  },
  {
    q: 'Honeycomb perde gerçekten enerji tasarrufu sağlar mı?',
    a: 'Evet, ölçülebilir bir farkı vardır. Hücresel yapı, pencere ile iç mekân arasında durağan hava katmanı oluşturur. Bu katman ısı iletimini frenlediğinden, kışın ısı kaybını yaklaşık yüzde 30–40 azaltır; yazın ise sıcak havanın içeriye geçişini yavaşlatır. Enerji tasarruf etkisi, pencere alanı ve perde açılma sıklığına bağlı olarak değişir.',
    category: 'Ürün',
  },
  {
    q: 'Sipariş verdikten sonra ürün ne zaman hazır olur?',
    a: 'Ölçüm alındıktan sonra standart üretim süresi 3–5 iş günüdür. Sipariş yoğunluğunun arttığı Nisan–Haziran döneminde bu süre 7 güne uzayabilir; bu durum sipariş aşamasında bildirilir. Acil talepler için ek ücretle hızlandırılmış üretim seçeneği mevcuttur.',
    category: 'Süreç',
  },
  {
    q: 'Bayilik başvurusu nasıl yapılır?',
    a: 'Fenetre Systems bayilik programı için WhatsApp hattından iletişime geçmeniz gerekir. Bölge potansiyeli, ilk stok yatırımı ve eğitim süreci hakkında detaylı bilgi sunulur. Aktif bayi ağı; Kocaeli, Sakarya ve Bursa\'da sürmektedir; İstanbul\'un farklı ilçeleri için de başvurular değerlendirilebilir.',
    category: 'Kurumsal',
  },
];

const categories = ['Tümü', 'Ürün', 'Süreç', 'Malzeme', 'Garanti', 'Genel', 'Kurumsal'];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState('Tümü');

  const filtered = activeCategory === 'Tümü' ? faqs : faqs.filter((f) => f.category === activeCategory);

  return (
    <section id="sss" className="py-16 md:py-24" style={{ backgroundColor: '#f8fdf8' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border"
            style={{ backgroundColor: '#f0f9f0', borderColor: '#83bd81', color: '#404e5e' }}>
            SSS
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4" style={{ color: '#404e5e' }}>
            <Link href="/" style={{ color: '#404e5e' }} className="hover:text-[#83bd81]">
              Maltepe Sineklik
            </Link>{' '}
            Hakkında Sıkça Sorulan Sorular
          </h2>
          <p className="text-base leading-relaxed" style={{ color: '#5a6a7d' }}>
            En çok merak edilen konuları tek sayfada yanıtladık.
            Cevap bulamazsanız WhatsApp üzerinden doğrudan sorabilirsiniz.
          </p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-4 py-1.5 rounded-full text-sm font-medium transition-all border"
              style={{
                backgroundColor: activeCategory === cat ? '#404e5e' : '#fff',
                color: activeCategory === cat ? '#fff' : '#5a6a7d',
                borderColor: activeCategory === cat ? '#404e5e' : '#e5e7eb',
              }}
              aria-pressed={activeCategory === cat}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQ list */}
        <div className="space-y-3">
          {filtered.map((faq, idx) => {
            const isOpen = open === idx;
            return (
              <div
                key={idx}
                className="rounded-xl border overflow-hidden transition-all"
                style={{
                  borderColor: isOpen ? '#83bd81' : '#e5e7eb',
                  backgroundColor: '#fff',
                }}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : idx)}
                  className="w-full flex items-start gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span
                    className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-sm mt-0.5 transition-all"
                    style={{
                      backgroundColor: isOpen ? '#83bd81' : '#f0f9f0',
                      color: isOpen ? '#fff' : '#83bd81',
                    }}
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                  <div className="flex-1">
                    <div className="font-semibold text-sm leading-snug" style={{ color: '#404e5e' }}>
                      {faq.q}
                    </div>
                    <span className="text-xs mt-1 inline-block px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: '#f0f9f0', color: '#83bd81' }}>
                      {faq.category}
                    </span>
                  </div>
                  <svg
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="w-4 h-4 flex-shrink-0 mt-1 transition-transform duration-300"
                    style={{
                      color: '#83bd81',
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    }}
                  >
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-0">
                    <div className="ml-10 text-sm leading-relaxed" style={{ color: '#5a6a7d' }}>
                      {faq.a}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA box */}
        <div className="mt-10 p-6 rounded-2xl text-center border"
          style={{ backgroundColor: '#f0f9f0', borderColor: '#83bd81' }}>
          <p className="font-semibold mb-3" style={{ color: '#404e5e' }}>
            Sorunuzun yanıtını bulamadınız mı?
          </p>
          <a
            href="https://wa.me/905403363873?text=Merhaba%2C%20bir%20sorum%20var."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-semibold transition-all hover:opacity-90"
            style={{ backgroundColor: '#25d366' }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp&apos;tan Sor
          </a>
        </div>
      </div>
    </section>
  );
}
