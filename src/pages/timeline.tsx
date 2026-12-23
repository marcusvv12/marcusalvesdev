import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Rocket, Sparkles } from "lucide-react";
import { ThemeToggle } from "../components/ThemeToggle";
import { StarBackground } from "../components/StarBackground";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { useLanguage } from "@/i18n/useLanguage";

const ORBITRON = { fontFamily: "'Orbitron', sans-serif" } as const;

const cx = (...values: (string | false | undefined)[]) =>
  values.filter(Boolean).join(" ");

type Lang = "en" | "pt";

/** Text that differs between languages; a plain string reads the same in both. */
type Text = string | { en: string; pt: string };

const L = (en: string, pt: string) => ({ en, pt });

type Chapter = {
  id: string;
  role: Text;
  org: string;
  location: Text;
  type: "work" | "education" | "program";
  /** "YYYY-MM" */
  start: string;
  /** "YYYY-MM", or null when it is still ongoing */
  end: string | null;
  /** true when `end` is a planned date (a degree), not a finished one */
  expected?: boolean;
  description: Text;
  tech: Text[];
  images: { src: string; alt: string }[];
};

const BH = "Belo Horizonte, BR";

const chapters: Chapter[] = [
  {
    id: "cotemig",
    role: L("IT Technician", "Técnico em Informática"),
    org: "Colégio e Faculdade COTEMIG",
    location: BH,
    type: "education",
    start: "2020-02",
    end: "2022-12",
    description: L(
      "Technical program in Information Technology, where I built my foundations in programming, networking and computer hardware, and earned the IT Technologist Certificate.",
      "Curso técnico em Informática, onde construí minha base em programação, redes e hardware, e conquistei o Certificado de Técnico em Informática."
    ),
    tech: [
      L("Programming Logic", "Lógica de Programação"),
      L("Networking", "Redes"),
      "Hardware",
      L("Databases", "Banco de Dados"),
    ],
    images: [],
  },
  {
    id: "montreal-it",
    role: L("IT Intern", "Estagiário de TI"),
    org: "Montreal Informática",
    location: BH,
    type: "work",
    start: "2022-05",
    end: "2022-11",
    description: L(
      "Created and configured firewall rules, helped troubleshoot network security issues, and assisted with the administration and maintenance of the company's server.",
      "Criação e configuração de regras de firewall, apoio na solução de problemas de segurança da rede e na administração e manutenção do servidor da empresa."
    ),
    tech: [
      "Firewall",
      L("Network Security", "Segurança de Redes"),
      L("Server Administration", "Administração de Servidores"),
      L("Troubleshooting", "Diagnóstico de Problemas"),
    ],
    images: [],
  },
  {
    id: "montreal-support",
    role: L("IT Support Intern — Level 1", "Estagiário de Suporte de TI — Nível 1"),
    org: "Montreal Informática",
    location: BH,
    type: "work",
    start: "2023-02",
    end: "2024-05",
    description: L(
      "Provided first-level technical support, diagnosing and resolving user issues, maintaining laptops and desktops, and installing and configuring software.",
      "Suporte técnico de Nível 1, com diagnóstico e resolução de problemas dos usuários, manutenção de notebooks e computadores, e instalação e configuração de softwares."
    ),
    tech: [
      L("Troubleshooting", "Diagnóstico de Problemas"),
      L("Customer Support", "Atendimento ao Usuário"),
      L("Hardware Maintenance", "Manutenção de Hardware"),
      L("Problem Solving", "Resolução de Problemas"),
      L("Communication", "Comunicação"),
    ],
    images: [
      { src: "/images/experience/montrealexp.jpg", alt: "Montreal Informática" },
    ],
  },
  {
    id: "puc",
    role: L("B.Sc. in Software Engineering", "Bacharelado em Engenharia de Software"),
    org: "PUC Minas",
    location: BH,
    type: "education",
    start: "2024-02",
    end: "2027-12",
    expected: true,
    description: L(
      "After starting out in Computer Science at PUC Minas in 2023, I moved to Software Engineering: a program focused on scalable software architecture, agile methodologies, and strong foundations in software engineering theory and practice.",
      "Depois de começar em Ciência da Computação na PUC Minas em 2023, migrei para Engenharia de Software: um curso focado em arquitetura de software escalável, metodologias ágeis e uma base sólida em teoria e prática de engenharia de software."
    ),
    tech: [
      "Scrum",
      L("Architecture", "Arquitetura"),
      L("Agile", "Ágil"),
      L("OOP", "POO"),
      L("DB Design", "Modelagem de Dados"),
    ],
    images: [{ src: "/images/experience/puc2.jpg", alt: "PUC Minas" }],
  },
  {
    id: "mac",
    role: L("Junior Full-Stack Developer", "Desenvolvedor Full-Stack Júnior"),
    org: "MAC Soluções",
    location: L("Remote", "Remoto"),
    type: "work",
    start: "2024-05",
    end: "2024-11",
    description: L(
      "Worked full-time and remotely as a full-stack developer, building and maintaining features across the front end and the back end.",
      "Atuação em tempo integral e remota como desenvolvedor full-stack, criando e mantendo funcionalidades no front-end e no back-end."
    ),
    tech: ["Full-Stack", L("Remote Work", "Trabalho Remoto")],
    images: [],
  },
  {
    id: "disney",
    role: "Cast Member, International College Program",
    org: "Walt Disney World",
    location: L("Orlando, USA", "Orlando, EUA"),
    type: "program",
    start: "2024-12",
    end: "2025-02",
    description: L(
      "Selected for a cultural work-exchange program at Magic Kingdom, strengthening English communication, teamwork and customer-service skills in an international team.",
      "Selecionado para um programa de intercâmbio cultural e de trabalho no Magic Kingdom, aprimorando a comunicação em inglês, o trabalho em equipe e o atendimento ao cliente em uma equipe internacional."
    ),
    tech: [
      L("Customer Service", "Atendimento ao Cliente"),
      L("Teamwork", "Trabalho em Equipe"),
      L("English", "Inglês"),
      L("Communication", "Comunicação"),
    ],
    images: [
      { src: "/images/experience/disney-2.jpeg", alt: "Disney World" },
    ],
  },
  {
    id: "90ti-intern",
    role: L("Web Development Intern", "Estagiário de Desenvolvimento Web"),
    org: "90 Tecnologia da Informação",
    location: BH,
    type: "work",
    start: "2025-04",
    end: "2026-09",
    description: L(
      "Worked on the new web version of the company's construction and business management application, using C#, React and Microsoft SQL Server, including web interface design.",
      "Atuação na nova versão web da aplicação de gerenciamento de obras e negócios da empresa, com C#, React e Microsoft SQL Server, incluindo design de interfaces web."
    ),
    tech: [
      "C#",
      "React",
      "TypeScript",
      "SQL Server",
      "TailwindCSS",
      L("UI Design", "Design de Interfaces"),
    ],
    images: [],
  },
  {
    id: "90ti",
    role: L("Junior Software Engineer", "Engenheiro de Software Júnior"),
    org: "90 Tecnologia da Informação",
    location: BH,
    type: "work",
    start: "2026-10",
    end: null,
    description: L(
      "Hired full-time after an 18-month internship. I develop software with TypeScript, Node.js, React and C#.",
      "Efetivado em tempo integral após 18 meses de estágio. Desenvolvo software com TypeScript, Node.js, React e C#."
    ),
    tech: ["TypeScript", "Node.js", "React", "C#"],
    images: [{ src: "/images/experience/90exp.jpg", alt: "90 Tecnologia da Informação" }],
  },
];

const typeLabels: Record<Chapter["type"], Text> = {
  work: L("Work", "Trabalho"),
  education: L("Education", "Formação"),
  program: L("Exchange Program", "Intercâmbio"),
};

const MONTHS: Record<Lang, string[]> = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  // abbreviated the way the Portuguese résumé writes them: "out. 2026"
  pt: ["jan.", "fev.", "mar.", "abr.", "mai.", "jun.", "jul.", "ago.", "set.", "out.", "nov.", "dez."],
};

const parseMonth = (value: string) => {
  const [year, month] = value.split("-").map(Number);
  return { year, month: month - 1 };
};

const formatMonth = (value: string, lang: Lang) => {
  const { year, month } = parseMonth(value);
  return `${MONTHS[lang][month]} ${year}`;
};

const currentMonth = () => {
  const today = new Date();
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;
};

/** Inclusive month count, the way résumés and LinkedIn display it. */
const formatDuration = (start: string, end: string, lang: Lang) => {
  const from = parseMonth(start);
  const to = parseMonth(end);
  const total = (to.year - from.year) * 12 + (to.month - from.month) + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  const units =
    lang === "pt"
      ? { year: ["ano", "anos"], month: ["mês", "meses"] }
      : { year: ["yr", "yrs"], month: ["mo", "mos"] };
  const parts: string[] = [];
  if (years) parts.push(`${years} ${units.year[years > 1 ? 1 : 0]}`);
  if (months) parts.push(`${months} ${units.month[months > 1 ? 1 : 0]}`);
  return parts.join(" ") || `1 ${units.month[0]}`;
};

const TimelineChapter = ({
  chapter,
  index,
}: {
  chapter: Chapter;
  index: number;
}) => {
  const { lang, t } = useLanguage();
  const ref = useRef<HTMLDivElement | null>(null);
  const active = useInView(ref, { margin: "-40% 0px -40% 0px" });

  const isCurrent = chapter.end === null;

  const period = `${formatMonth(chapter.start, lang)} — ${
    chapter.end && !chapter.expected
      ? formatMonth(chapter.end, lang)
      : t(L("Present", "atual"))
  }`;

  const durationLabel = chapter.expected
    ? `${t(L("Expected", "Previsão:"))} ${formatMonth(chapter.end as string, lang)}`
    : formatDuration(chapter.start, chapter.end ?? currentMonth(), lang);

  return (
    <div ref={ref} className="relative py-14 md:py-24">
      <div className="flex flex-col gap-8 pl-16 pr-4 md:flex-row md:items-start md:gap-14 md:pl-28 md:pr-8">
        {/* Launch year — sticks alongside the text while you read the chapter */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="hidden shrink-0 md:sticky md:top-32 md:block md:w-44 lg:w-52"
        >
          <p
            style={ORBITRON}
            className={cx(
              "text-5xl font-black transition-colors duration-700 lg:text-6xl",
              active ? "text-primary text-glow" : "text-foreground/20"
            )}
          >
            {parseMonth(chapter.start).year}
          </p>
          <p className="mt-3 text-xs uppercase tracking-[0.2em] text-foreground/45">
            {formatMonth(chapter.start, lang)}
          </p>
        </motion.div>

        {/* Text, floating — no card, no border */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="relative min-w-0 flex-1"
        >
          {/* soft darkening so the starfield never fights the text */}
          <div className="pointer-events-none absolute -inset-x-6 -inset-y-8 -z-10 bg-[radial-gradient(ellipse_at_center,hsl(var(--background)/0.92),transparent_72%)]" />

          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium uppercase tracking-[0.2em] text-primary">
            <span style={ORBITRON}>
              {t(L("Chapter", "Capítulo"))} {String(index + 1).padStart(2, "0")}
            </span>
            <span className="text-foreground/25">/</span>
            <span className="text-foreground/45">
              {t(typeLabels[chapter.type])}
            </span>
            {isCurrent && (
              <span className="flex items-center gap-1.5 text-emerald-300">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                {t(L("Current", "Atual"))}
              </span>
            )}
          </div>

          <h2
            style={ORBITRON}
            className="mt-5 text-2xl font-bold leading-snug md:text-3xl lg:text-4xl"
          >
            {t(chapter.role)}
          </h2>
          <p className="mt-3 text-lg font-semibold text-primary text-glow md:text-xl">
            {chapter.org}
          </p>

          <p className="mt-4 text-sm text-foreground/45">
            {period} · {durationLabel} · {t(chapter.location)}
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground/70 md:text-lg">
            {t(chapter.description)}
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {chapter.tech.map((tech) => (
              <span
                key={t(tech)}
                className="rounded-full border border-primary/25 bg-primary/5 px-3.5 py-1.5 text-xs text-foreground/65 transition-colors duration-300 hover:border-primary/60 hover:text-primary"
              >
                {t(tech)}
              </span>
            ))}
          </div>

          {chapter.images.length > 0 && (
            <div className="mt-8 flex max-w-2xl flex-col gap-5">
              {chapter.images.map((image) => (
                <div key={image.src} className="group/window relative">
                  <div className="absolute -inset-2 rounded-2xl bg-primary/20 opacity-0 blur-lg transition-opacity duration-500 group-hover/window:opacity-100" />
                  <div className="relative overflow-hidden rounded-2xl ring-1 ring-primary/25">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      className="aspect-video w-full object-cover transition-transform duration-700 group-hover/window:scale-105"
                    />
                    {/* glass sheen + vignette, keeping the cockpit-window feel */}
                    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.16),transparent_40%)]" />
                    <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_40px_rgba(0,0,0,0.5)]" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export const Timeline = () => {
  const { lang, t } = useLanguage();
  const listRef = useRef<HTMLDivElement | null>(null);
  const [pathHeight, setPathHeight] = useState(0);

  useEffect(() => {
    const element = listRef.current;
    if (!element) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === element) {
          setPathHeight(entry.contentRect.height);
        }
      }
    });

    resizeObserver.observe(element);
    return () => resizeObserver.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 40%", "end 60%"],
  });

  const trailHeight = useTransform(scrollYProgress, [0, 1], [0, pathHeight]);
  const trailOpacity = useTransform(scrollYProgress, [0, 0.04], [0, 1]);

  const stats = [
    { value: String(chapters.length), label: t(L("chapters", "capítulos")) },
    { value: "2", label: t(L("countries", "países")) },
    {
      value: formatMonth(chapters[0].start, lang),
      label: t(L("launch date", "data de lançamento")),
    },
  ];

  return (
    <div className="w-full bg-background">
      <ThemeToggle />
      <StarBackground />
      <Navbar />

      <header className="relative mx-auto max-w-4xl px-4 pt-36 text-center md:pt-44">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.3em] text-primary"
        >
          <Sparkles size={13} />
          {t(L("Flight log", "Diário de bordo"))}
        </motion.span>

        <motion.h1
          style={ORBITRON}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-6 text-3xl font-black leading-tight md:text-5xl"
        >
          {t(L("From", "Dos"))}{" "}
          <span className="text-primary text-glow">
            {t(L("Disney Dreams", "Sonhos da Disney"))}
          </span>
          <br className="hidden sm:block" /> {t(L("to", "às"))}{" "}
          <span className="text-primary text-glow">
            {t(L("Digital Realities", "Realidades Digitais"))}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-foreground/70 md:text-base"
        >
          {t(
            L(
              "Disney magic meets creative coding. Every chapter below taught me something — attention to detail, creativity, storytelling — and I bring all of it to every project. The mission stays the same:",
              "A magia da Disney encontra a programação criativa. Cada capítulo abaixo me ensinou algo — atenção aos detalhes, criatividade, storytelling — e levo tudo isso para cada projeto. A missão continua a mesma:"
            )
          )}{" "}
          <span className="font-semibold text-primary">
            {t(L("seamless experiences", "experiências fluidas"))}
          </span>
          {t(L(", from frontend build to backend.", ", do frontend ao backend."))}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-wrap justify-center gap-x-12 gap-y-6"
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <p
                style={ORBITRON}
                className="text-2xl font-bold text-primary text-glow"
              >
                {stat.value}
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-foreground/45">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="mt-12 flex justify-center text-primary/60"
        >
          <ArrowDown size={20} />
        </motion.div>
      </header>

      <div ref={listRef} className="relative mx-auto max-w-6xl pb-10">
        {/* Trajectory — dashed ahead of the rocket, lit behind it */}
        <div
          style={{
            height: pathHeight,
            backgroundImage:
              "repeating-linear-gradient(to bottom, hsl(var(--primary) / 0.3) 0 6px, transparent 6px 16px)",
          }}
          className="absolute left-6 top-0 w-[2px] -translate-x-1/2 [mask-image:linear-gradient(to_bottom,transparent,black_5%,black_95%,transparent)] md:left-10"
        >
          <motion.div
            style={{ height: trailHeight, opacity: trailOpacity }}
            className="absolute inset-x-0 top-0 bg-gradient-to-b from-primary/10 via-primary/80 to-primary shadow-[0_0_14px_rgba(139,92,246,0.85)]"
          />
        </div>

        {/* The rocket, riding the trajectory */}
        <motion.div
          style={{ top: trailHeight }}
          className="absolute left-6 z-30 -translate-x-1/2 md:left-10"
        >
          <div className="relative -translate-y-1/2">
            {/* exhaust plume, trailing behind (above) the rocket */}
            <motion.div
              animate={{
                scaleY: [1, 1.45, 0.85, 1.3, 1],
                opacity: [0.8, 1, 0.65, 1, 0.8],
              }}
              transition={{ duration: 0.45, repeat: Infinity, ease: "easeInOut" }}
              style={{ originY: 1 }}
              className="absolute bottom-full left-1/2 h-16 w-[8px] -translate-x-1/2 rounded-full bg-gradient-to-t from-amber-300 via-primary/70 to-transparent blur-[3px]"
            />
            <Rocket
              size={40}
              strokeWidth={1.6}
              className="rotate-[135deg] fill-background text-primary drop-shadow-[0_0_16px_rgba(139,92,246,0.95)]"
            />
          </div>
        </motion.div>

        {chapters.map((chapter, index) => (
          <TimelineChapter key={chapter.id} chapter={chapter} index={index} />
        ))}
      </div>

      {/* Deep space ahead */}
      <div className="relative mx-auto max-w-6xl px-4 pb-24 text-center">
        <div className="mx-auto mb-6 h-1.5 w-1.5 animate-pulse rounded-full bg-primary shadow-[0_0_18px_6px_rgba(139,92,246,0.5)]" />
        <p
          style={ORBITRON}
          className="text-xs uppercase tracking-[0.35em] text-primary"
        >
          {t(L("To be continued", "Continua"))}
        </p>
        <p className="mx-auto mt-3 max-w-md text-sm text-foreground/55">
          {t(L("The next chapter is still being written.", "O próximo capítulo ainda está sendo escrito."))}
        </p>
      </div>

      <Footer />
    </div>
  );
};
