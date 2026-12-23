import { ArrowRight, ArrowUpRight, Radio } from "lucide-react";
import { projects } from "../data/projects";
import { useLanguage } from "@/i18n/useLanguage";

const ORBITRON = { fontFamily: "'Orbitron', sans-serif" };

const ProjectTile = ({ project, index }) => {
  const { t } = useLanguage();
  // the whole tile is the link when the project has one
  const Wrapper = project.link ? "a" : "div";
  const linkProps = project.link
    ? { href: project.link, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Wrapper
      {...linkProps}
      className={`group relative block overflow-hidden rounded-2xl border border-border bg-card transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_20px_60px_-20px_rgba(139,92,246,0.55)] ${
        project.featured
          ? "h-[340px] sm:h-[380px] lg:col-span-3 lg:h-[430px]"
          : "h-[300px] lg:col-span-2 lg:h-[330px]"
      }`}
    >
      {/* Screenshot */}
      <img
        src={project.image}
        alt={project.title}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-105"
      />

      {/* Readability veil — lifts a little on hover so the screenshot shows through */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/30 transition-opacity duration-500 group-hover:opacity-90" />

      {/* Scan sweep */}
      <div className="pointer-events-none absolute inset-x-0 -top-1/2 h-1/2 bg-gradient-to-b from-transparent via-primary/20 to-transparent transition-transform duration-[1400ms] ease-out group-hover:translate-y-[300%]" />

      {/* HUD corner brackets */}
      <span className="pointer-events-none absolute left-3 top-3 h-5 w-5 border-l border-t border-primary/0 transition-colors duration-500 group-hover:border-primary/70" />
      <span className="pointer-events-none absolute right-3 top-3 h-5 w-5 border-r border-t border-primary/0 transition-colors duration-500 group-hover:border-primary/70" />
      <span className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b border-l border-primary/0 transition-colors duration-500 group-hover:border-primary/70" />
      <span className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b border-r border-primary/0 transition-colors duration-500 group-hover:border-primary/70" />

      {/* Index */}
      <span
        style={ORBITRON}
        className="absolute right-5 top-5 text-xs font-bold tracking-widest text-foreground/30 transition-colors duration-500 group-hover:text-primary/70"
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* Live badge, only where there really is a live URL */}
      {project.link && (
        <span className="absolute left-5 top-5 flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-widest text-emerald-300 backdrop-blur-sm">
          <Radio size={10} />
          {t({ en: "Live", pt: "No ar" })}
        </span>
      )}

      {/* Content */}
      <div className="relative flex h-full flex-col justify-end p-6">
        <div className="mb-3 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-primary/25 bg-primary/5 px-2.5 py-1 text-[11px] text-foreground/70 backdrop-blur-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        <h3
          style={ORBITRON}
          className={`font-bold leading-tight transition-colors duration-300 group-hover:text-primary ${
            project.featured ? "text-2xl lg:text-3xl" : "text-xl"
          }`}
        >
          {project.title}
        </h3>

        {/* visible by default on touch, revealed on hover on desktop */}
        <div className="mt-0 max-h-40 overflow-hidden opacity-100 transition-all duration-500 md:mt-0 md:max-h-0 md:opacity-0 md:group-hover:mt-3 md:group-hover:max-h-40 md:group-hover:opacity-100">
          <p className="pt-3 text-sm leading-relaxed text-foreground/70 md:pt-0">
            {t(project.description)}
          </p>

          {project.link && (
            <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
              {t({ en: "Visit site", pt: "Visitar site" })}
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          )}
        </div>
      </div>
    </Wrapper>
  );
};

export const ProjectsSection = () => {
  const { t } = useLanguage();

  return (
    <section id="projects" className="relative px-4 py-24">
      <div className="container mx-auto max-w-6xl">
        <p
          style={ORBITRON}
          className="text-center text-[11px] font-medium uppercase tracking-[0.3em] text-primary"
        >
          {t({ en: "Selected work", pt: "Trabalhos selecionados" })}
        </p>

        <h2
          style={ORBITRON}
          className="mt-5 text-center text-3xl font-black md:text-5xl"
        >
          {t({ en: "Featured", pt: "Projetos em" })}{" "}
          <span className="text-primary text-glow">
            {t({ en: "Projects", pt: "Destaque" })}
          </span>
        </h2>

        <p className="mx-auto mt-6 mb-14 max-w-2xl text-center text-sm leading-relaxed text-foreground/70 md:text-base">
          {t({
            en: "Systems I have built and shipped — from ERPs used by engineering companies to personal projects born out of curiosity. Hover a panel to open its file.",
            pt: "Sistemas que construí e coloquei no ar — de ERPs usados por empresas de engenharia a projetos pessoais nascidos da curiosidade. Passe o mouse sobre um painel para abrir sua ficha.",
          })}
        </p>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {projects.map((project, index) => (
            <ProjectTile key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="mt-14 text-center">
          <a
            className="cosmic-button mx-auto flex w-fit items-center gap-2"
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/marcusvv12"
          >
            {t({ en: "Check My GitHub", pt: "Veja meu GitHub" })}{" "}
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
