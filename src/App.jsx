import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ConceptSection from './components/ConceptSection';
import SmartExplorer from './components/SmartExplorer';
import LeisureShowcase from './components/LeisureShowcase';
import LocationSection from './components/LocationSection';
import ObraProgressSection from './components/ObraProgressSection';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import LightboxModal from './components/LightboxModal';

export default function App() {
  const [lightboxMedia, setLightboxMedia] = useState(null);

  return (
    <div className="min-h-screen bg-[#FFF9ED] text-[#2B130A]">
      <Header />

      <main>
        <Hero onOpenVideo={setLightboxMedia} />
        <ConceptSection onOpenVideo={setLightboxMedia} />
        <SmartExplorer onOpenMedia={setLightboxMedia} />
        <LeisureShowcase onOpenMedia={setLightboxMedia} />
        <LocationSection onOpenImage={setLightboxMedia} />
        <ObraProgressSection onOpenMedia={setLightboxMedia} />
      </main>

      <Footer />
      <WhatsAppFloat />
      <LightboxModal media={lightboxMedia} onClose={() => setLightboxMedia(null)} />
    </div>
  );
}
