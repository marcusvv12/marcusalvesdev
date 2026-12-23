import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/i18n/useLanguage";

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="py-12 px-4 bg-card relative border-t border-border mt-12 pt-8 flex flex-wrap justify-between items-center">
      {" "}
      <p className="text-sm text-muted-foreground">
        {" "}
        &copy; {new Date().getFullYear()} Marcus Vinicius Vieira Alves.{" "}
        {t({ en: "Copyright reserved.", pt: "Todos os direitos reservados." })}
      </p>
      <a
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label={t({ en: "Back to top", pt: "Voltar ao topo" })}
        className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors cursor-pointer"
      >
        <ArrowUp size={20} />
      </a>
    </footer>
  );
};
