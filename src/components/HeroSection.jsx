import { useLanguage } from "@/i18n/useLanguage";

export const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4"
    >
      <div className="container max-w-5xl mx-auto text-center z-10">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            <span className="opacity-0 animate-fade-in">
              {t({ en: "Hi, I'm", pt: "Olá, eu sou" })}
            </span>{" "}
            {/* the name never splits: if the line is too narrow, it moves down whole */}
            <span className="whitespace-nowrap">
              <span className="text-primary opacity-0 animate-fade-in-delay-1">
                Marcus
              </span>{" "}
              <span className="text-gradient ml-2 opacity-0 animate-fade-in-delay-2">
                Alves
              </span>
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto opacity-0 animate-fade-in-delay-3">
            {t({
              en: "I create web experiences that are not only functional but also visually stunning. I build applications that delight users and stand the test of time.",
              pt: "Crio experiências web que não são apenas funcionais, mas também visualmente impressionantes. Desenvolvo aplicações que encantam os usuários e resistem ao tempo.",
            })}
          </p>

          <div className="pt-4 opacity-0 animate-fade-in-delay-4">
            <a href="/timeline" className="cosmic-button">
              {t({ en: "My Experience", pt: "Minha Experiência" })}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
