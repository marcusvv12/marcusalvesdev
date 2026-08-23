import React from "react";
import { Navbar } from "../components/Navbar";
import { ThemeToggle } from "../components/ThemeToggle";
import { StarBackground } from "@/components/StarBackground";
import { CertificatesSection } from "../components/CertificatesSection";
import { Footer } from "../components/Footer";

export const Certificates = () => {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <StarBackground />

      <Navbar />

      <div className="h-20 md:h-24" />

      <main className="container mx-auto px-4">
        <section id="certificates" className="pb-20">
          <CertificatesSection />
        </section>
      </main>

      <Footer />

      <div className="fixed right-4 bottom-4 z-50">
        <ThemeToggle />
      </div>
    </div>
  );
};
