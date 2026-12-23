import { useLanguage } from "@/i18n/useLanguage";
import { FavoritesSection } from "./FavoritesSection";

export const AboutSection = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-24 px-4 relative">
      {" "}
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          {t({ en: "About", pt: "Sobre" })}{" "}
          <span className="text-primary">{t({ en: "Me", pt: "Mim" })}</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              {t({
                en: "Problem Solver & Code Enthusiast",
                pt: "Solucionador de Problemas & Entusiasta de Código",
              })}
            </h3>

            <p className="text-muted-foreground">
              {t({
                en: "I began my programming journey five years ago in technical high school, but my connection to the field started long before.",
                pt: "Comecei minha jornada na programação há cinco anos, no ensino técnico, mas minha ligação com a área começou muito antes.",
              })}
            </p>

            <p className="text-muted-foreground">
              {t({
                en: "I love solving problems and crafting solutions that make a real difference for people, turning ideas into practical, impactful applications.",
                pt: "Adoro resolver problemas e criar soluções que fazem diferença de verdade na vida das pessoas, transformando ideias em aplicações práticas e de impacto.",
              })}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="/contact" className="cosmic-button">
                {t({ en: "Get In Touch", pt: "Entre em Contato" })}
              </a>
            </div>
          </div>

          <div className="flex justify-center my-12">
            <img
              src="/images/me/me.jpg"
              alt="Marcus Alves"
              className="rounded-xl shadow-lg max-w-full h-auto"
            />
          </div>
        </div>

        <FavoritesSection />
      </div>
    </section>
  );
};
