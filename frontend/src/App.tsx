import { useState } from 'react';
import { AboutSection } from './components/about/AboutSection';
import { CampaignsSection } from './components/campaigns/CampaignsSection';
import { CareersSection } from './components/careers/CareersSection';
import {
  FloatingAiChat,
  type ExternalChatTrigger,
} from './components/chatbot/FloatingAiChat';
import { ContactSection } from './components/contact/ContactSection';
import { HeroSection } from './components/home/HeroSection';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { PromotionsSection } from './components/promotions/PromotionsSection';
import { ServicesSection } from './components/services/ServicesSection';
import type { ClaroPromotion } from './types';

export function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatTrigger, setChatTrigger] = useState<ExternalChatTrigger | null>(null);

  const handleOpenVentasAssistant = () => {
    setChatTrigger({
      id: Date.now(),
      role: 'ventas',
    });
    setIsChatOpen(true);
  };

  const handleConsultPromotion = (promotion: ClaroPromotion) => {
    setChatTrigger({
      id: Date.now(),
      role: 'ventas',
      draftText: `Hola, quisiera consultar información sobre "${promotion.name}" (${promotion.category}).`,
    });
    setIsChatOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <CampaignsSection onOpenVentasAssistant={handleOpenVentasAssistant} />
        <PromotionsSection onConsultPromotion={handleConsultPromotion} />
        <CareersSection />
        <ContactSection />
      </main>

      <Footer />

      <FloatingAiChat
        isOpen={isChatOpen}
        onOpenChange={setIsChatOpen}
        externalTrigger={chatTrigger}
      />
    </div>
  );
}

export default App;
