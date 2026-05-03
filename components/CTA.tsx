import Link from 'next/link';

export default function CTA() {
  return (
    <section id="teklif" className="py-16 md:py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-8 md:p-14 text-center relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #404e5e 0%, #2e3a47 100%)' }}>

          {/* Background decoration */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full opacity-10"
              style={{ backgroundColor: '#83bd81' }} />
            <div className="absolute -bottom-8 -left-8 w-36 h-36 rounded-full opacity-10"
              style={{ backgroundColor: '#83bd81' }} />
          </div>

          <div className="relative">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 border border-white/20"
              style={{ backgroundColor: 'rgba(131,189,129,0.2)', color: '#83bd81' }}>
              Ücretsiz Ölçüm &amp; Teklif
            </div>

            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 leading-tight">
              <Link href="/" className="text-white hover:text-[#83bd81] transition-colors">
                Sineklik Maltepe
              </Link>{' '}
              Hizmetine Bugün Başlayın
            </h2>

            <p className="text-base leading-relaxed mb-3 max-w-2xl mx-auto" style={{ color: '#b0bec5' }}>
              Birkaç mesajla randevu oluşturabilirsiniz. Teknisyenimiz adresinize gelir,
              yerinde ölçüm alır ve net fiyat teklifi verir — herhangi bir ödeme ya da taahhüt olmadan.
            </p>

            <p className="text-sm leading-relaxed mb-8 max-w-2xl mx-auto" style={{ color: '#90a4ae' }}>
              <strong style={{ color: '#83bd81' }}>Bayilik için</strong> de aynı hat üzerinden ulaşabilirsiniz.
              Fenetre Systems bayilik programı hakkında detaylı bilgi WhatsApp&apos;tan iletilir.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4 justify-center mb-8">
              <a
                href="https://wa.me/905403363873?text=Merhaba%2C%20%C3%BCcretsiz%20%C3%B6l%C3%A7%C3%BCm%20randevusu%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-7 py-3.5 rounded-xl text-white font-bold text-base shadow-lg transition-all hover:opacity-90 hover:shadow-xl"
                style={{ backgroundColor: '#25d366' }}
                aria-label="WhatsApp ile ücretsiz ölçüm randevusu al"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Randevu
              </a>
              <a
                href="tel:+905403363873"
                className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-base border-2 transition-all hover:bg-white/10"
                style={{ borderColor: '#fff', color: '#fff' }}
                aria-label="Hemen ara"
              >
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +90 540 336 3873
              </a>
            </div>

            {/* Bayilik CTA */}
            <div className="pt-6 border-t border-white/10">
              <p className="text-sm mb-3" style={{ color: '#90a4ae' }}>Bölgenizde bayilik fırsatını değerlendirmek ister misiniz?</p>
              <a
                href="https://wa.me/905403363873?text=Merhaba%2C%20Fenetre%20Systems%20bayilik%20ba%C5%9Fvurusu%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all hover:opacity-90"
                style={{ backgroundColor: '#83bd81', color: '#fff' }}
              >
                Bayilik Başvurusu →
              </a>
            </div>

            {/* Internal links */}
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {[
                { label: 'Maltepe Sineklik', href: '/' },
                { label: 'Sineklik', href: '/' },
                { label: 'Plise Perde', href: '/' },
                { label: 'Jaluzi Perde', href: '/' },
              ].map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  className="px-3 py-1 rounded-full text-xs transition-all hover:bg-white/20"
                  style={{ color: '#90a4ae', border: '1px solid rgba(255,255,255,0.15)' }}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
