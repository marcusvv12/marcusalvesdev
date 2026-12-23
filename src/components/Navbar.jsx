import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/i18n/useLanguage";
import { LanguageToggle } from "./LanguageToggle";

const navItems = [
  { name: { en: "Home", pt: "Início" }, href: "/" },
  { name: { en: "Experience", pt: "Experiência" }, href: "/timeline" },
  { name: { en: "Projects", pt: "Projetos" }, href: "/projects" },
  { name: { en: "Skills", pt: "Habilidades" }, href: "/skills" },
  { name: { en: "Certificates", pt: "Certificados" }, href: "/certificates" },
  { name: { en: "About", pt: "Sobre" }, href: "/about" },
  { name: { en: "Contact", pt: "Contato" }, href: "/contact" },
  { name: { en: "CV", pt: "Currículo" }, href: "/cv" },
];

export const Navbar = () => {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300",
        isScrolled
          ? "py-3 bg-background/80 backdrop-blur-md shadow-xs"
          : "py-5"
      )}
    >
      <div className="container flex items-center justify-between">
        <Link
          className="text-xl font-bold text-primary flex items-center"
          to="/"
        >
          <span className="relative z-10">
            <span className="text-glow text-foreground"> Marcus </span>{" "}
            {t({ en: "Portfolio", pt: "Portfólio" })}
          </span>
        </Link>

        <div className="flex items-center gap-4 lg:gap-6">
          {/* desktop nav */}
          <div className="hidden lg:flex items-center gap-5 text-sm xl:gap-7 xl:text-base">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="text-foreground/80 hover:text-primary transition-colors duration-300"
              >
                {t(item.name)}
              </Link>
            ))}
          </div>

          <LanguageToggle className="z-50" />

          {/* mobile nav toggle */}
          <button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 text-foreground z-50"
            aria-label={
              isMenuOpen
                ? t({ en: "Close Menu", pt: "Fechar menu" })
                : t({ en: "Open Menu", pt: "Abrir menu" })
            }
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* mobile nav menu */}
        <div
          className={cn(
            "fixed inset-0 bg-background/95 backdrop-blur-md z-40 flex flex-col items-center justify-center transition-all duration-300 lg:hidden",
            isMenuOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          )}
        >
          <div className="flex flex-col space-y-8 text-xl">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="text-foreground/80 hover:text-primary transition-colors duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                {t(item.name)}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};
