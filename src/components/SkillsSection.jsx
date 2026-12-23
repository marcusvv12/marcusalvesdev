import { useState } from "react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/i18n/useLanguage";
import {
  SiAngular,
  SiBootstrap,
  SiC,
  SiCplusplus,
  SiDelphi,
  SiFigma,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenjdk,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSharp,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import {
  IconBrandVisualStudio,
  IconBrandVscode,
  IconDatabase,
  IconLanguage,
} from "@tabler/icons-react";

// `color` is each brand's colour, nudged brighter where the official one would
// disappear against the dark card.
const skills = [
  // Frontend
  { name: "HTML/CSS", level: 100, category: "frontend", Icon: SiHtml5, color: "#E34F26" },
  { name: "JavaScript", level: 90, category: "frontend", Icon: SiJavascript, color: "#F7DF1E" },
  { name: "React", level: 100, category: "frontend", Icon: SiReact, color: "#61DAFB" },
  { name: "TypeScript", level: 100, category: "frontend", Icon: SiTypescript, color: "#4B8DD6" },
  { name: "Tailwind CSS", level: 100, category: "frontend", Icon: SiTailwindcss, color: "#38BDF8" },
  { name: "Next.js", level: 100, category: "frontend", Icon: SiNextdotjs, color: "#E8E8EC" },
  { name: "Angular", level: 90, category: "frontend", Icon: SiAngular, color: "#F0325A" },
  { name: "Bootstrap", level: 100, category: "frontend", Icon: SiBootstrap, color: "#9B6FE8" },

  // Backend
  { name: "Node.js", level: 100, category: "backend", Icon: SiNodedotjs, color: "#7DC960" },
  { name: "C#", level: 100, category: "backend", Icon: SiSharp, color: "#C173BE" },
  { name: "PHP", level: 100, category: "backend", Icon: SiPhp, color: "#9DA2D4" },
  { name: "Laravel", level: 90, category: "backend", Icon: SiLaravel, color: "#FF4030" },
  { name: "Java", level: 100, category: "backend", Icon: SiOpenjdk, color: "#F0A030" },
  { name: "MySQL", level: 100, category: "backend", Icon: SiMysql, color: "#5C9BC4" },
  { name: "SQL Server", level: 100, category: "backend", Icon: IconDatabase, color: "#E8483F" },
  { name: "PostgreSQL", level: 100, category: "backend", Icon: SiPostgresql, color: "#5A8BE8" },
  { name: "C", level: 100, category: "backend", Icon: SiC, color: "#B6C6D8" },
  { name: "C++", level: 75, category: "backend", Icon: SiCplusplus, color: "#4A8FD0" },
  { name: "Delphi", level: 70, category: "backend", Icon: SiDelphi, color: "#E04447" },
  { name: "Python", level: 85, category: "backend", Icon: SiPython, color: "#5B9BD5" },

  // Tools
  { name: "Git/GitHub", level: 100, category: "tools", Icon: SiGit, color: "#F05032" },
  { name: "Visual Studio", level: 100, category: "tools", Icon: IconBrandVisualStudio, color: "#A97BE0" },
  { name: "Figma", level: 80, category: "tools", Icon: SiFigma, color: "#F2724E" },
  { name: "VS Code", level: 100, category: "tools", Icon: IconBrandVscode, color: "#3AA0E8" },
  { name: "SQL Management", level: 100, category: "tools", Icon: IconDatabase, color: "#E06A5E" },

  // Languages
  { name: { en: "English", pt: "Inglês" }, level: 100, category: "languages", Icon: IconLanguage, color: "#A78BFA" },
  { name: { en: "Portuguese", pt: "Português" }, level: 100, category: "languages", Icon: IconLanguage, color: "#A78BFA" },
  { name: { en: "Spanish", pt: "Espanhol" }, level: 75, category: "languages", Icon: IconLanguage, color: "#A78BFA" },
  { name: { en: "French", pt: "Francês" }, level: 40, category: "languages", Icon: IconLanguage, color: "#A78BFA" },
];

const categories = ["all", "frontend", "backend", "tools", "languages"];

const categoryLabels = {
  all: { en: "All", pt: "Todas" },
  frontend: { en: "Frontend", pt: "Frontend" },
  backend: { en: "Backend", pt: "Backend" },
  tools: { en: "Tools", pt: "Ferramentas" },
  languages: { en: "Languages", pt: "Idiomas" },
};

export const SkillsSection = () => {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );
  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          {t({ en: "My", pt: "Minhas" })}{" "}
          <span className="text-primary">{t({ en: "Skills", pt: "Habilidades" })}</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300 capitalize",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-forefround hover:bd-secondary"
              )}
            >
              {t(categoryLabels[category])}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, key) => (
            <div
              key={key}
              className="bg-card p-6 rounded-lg shadow-xs card-hover"
            >
              <div className="text-left mb-4 flex items-center gap-3">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                  style={{
                    background: `${skill.color}1a`,
                    border: `1px solid ${skill.color}33`,
                  }}
                >
                  <skill.Icon size={22} color={skill.color} />
                </span>
                <h3 className="font-semibold text-lg">{t(skill.name)}</h3>
              </div>
              <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]"
                  style={{ width: skill.level + "%" }}
                />
              </div>

              <div className="text-right mt-1">
                <span className="text-sm text-muted-foreground">
                  {skill.level}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
