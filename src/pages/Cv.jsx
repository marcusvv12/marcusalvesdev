import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { ThemeToggle } from "../components/ThemeToggle";
import { StarBackground } from "@/components/StarBackground";
import { useLanguage } from "@/i18n/useLanguage";

export const Cv = () => {
  // the résumé follows the site language, set by the switch in the navbar
  const { lang, t } = useLanguage();

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Fundo com estrelas */}
      <StarBackground />

      {/* Navbar fixa */}
      <Navbar />

      {/* Espaço para compensar altura da navbar */}
      <div className="h-20 md:h-24" />

      {/* Conteúdo principal */}
      <main className="container flex flex-col items-center justify-center px-4 mx-auto pb-4">
        {/* PDF do CV ajustado para quase tela cheia */}
        <div className="w-full max-w-[1200px] flex-1">
          <iframe
            key={lang}
            src={lang === "pt" ? "/pdf/curriculo.pdf" : "/pdf/resume.pdf"}
            title={t({ en: "Résumé — Marcus Alves", pt: "Currículo — Marcus Alves" })}
            className="w-full h-[calc(100vh-160px)] shadow-lg rounded-lg"
            style={{ minHeight: "80vh" }}
          ></iframe>
        </div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Theme Toggle fixo */}
      <div className="fixed right-4 bottom-4 z-50">
        <ThemeToggle />
      </div>
    </div>
  );
};
