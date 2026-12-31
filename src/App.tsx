import { useCallback, useState } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Clients, Stats, Ticker } from "@/components/Ticker";
import { Work } from "@/components/Work";
import { Services } from "@/components/Services";
import { Studio } from "@/components/Studio";
import { Pricing } from "@/components/Pricing";
import { Voices } from "@/components/Voices";
import { Faq } from "@/components/Faq";
import { Cta, Footer } from "@/components/Closing";
import { Inquiry } from "@/components/Inquiry";
import { Modal } from "@/components/Modal";

export default function App() {
  const [inquiry, setInquiry] = useState<{ open: boolean; context?: string }>({ open: false });

  const openInquiry = useCallback((context?: string) => setInquiry({ open: true, context }), []);
  const closeInquiry = useCallback(
    () => setInquiry((current) => ({ ...current, open: false })),
    []
  );

  return (
    <div className="relative min-h-screen overflow-x-clip bg-paper text-ink">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Header onOpenInquiry={() => openInquiry()} />

      <main id="main" tabIndex={-1} className="outline-none">
        <Hero onOpenInquiry={() => openInquiry()} />
        <Ticker />
        <Clients />
        <Stats />
        <Work onOpenInquiry={openInquiry} />
        <Services />
        <Studio />
        <Pricing onOpenInquiry={openInquiry} />
        <Voices />
        <Faq />
        <Cta onOpenInquiry={() => openInquiry()} />
      </main>

      <Footer />

      <Modal open={inquiry.open} onClose={closeInquiry} label="Start a project" size="md">
        <Inquiry context={inquiry.context} onClose={closeInquiry} />
      </Modal>
    </div>
  );
}
