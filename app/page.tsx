import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Products from '@/components/Products';
import BrandValue from '@/components/BrandValue';
import Expertise from '@/components/Expertise';
import Process from '@/components/Process';
import Gallery from '@/components/Gallery';
import TrustProof from '@/components/TrustProof';
import ServiceAreas from '@/components/ServiceAreas';
import MaterialQuality from '@/components/MaterialQuality';
import FAQ from '@/components/FAQ';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import MobileBar from '@/components/MobileBar';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Products />
        <BrandValue />
        <Expertise />
        <Process />
        <Gallery />
        <TrustProof />
        <ServiceAreas />
        <MaterialQuality />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
