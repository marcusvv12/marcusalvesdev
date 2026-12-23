import { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";
import {
  Award,
  BadgeCheck,
  Code2,
  Database,
  GraduationCap,
  Sparkles,
  X,
  ExternalLink,
  Calendar,
} from "lucide-react";
import TechBadge from "./TechBadge";
import { useLanguage } from "@/i18n/useLanguage";

// Sourced from Marcus Alves' resume (CERTIFICATIONS section).
// Text fields are { en, pt } pairs, read through useLanguage().t.
// `image` can point to a scan/photo of the certificate
// (e.g. "/images/certificates/react.png"); leave it null to fall back to the
// animated medal icon.
const certificates = [
  {
    id: 1,
    title: {
      en: "IT Technologist Certificate",
      pt: "Certificado de Técnico em Informática",
    },
    issuer: "Colégio e Faculdade COTEMIG",
    date: "2022",
    category: "general",
    image: null,
    credentialUrl: "",
    description: {
      en: "Technical qualification in Information Technology.",
      pt: "Qualificação técnica em Tecnologia da Informação.",
    },
    skills: [
      { en: "IT", pt: "TI" },
      { en: "Systems Administration", pt: "Administração de Sistemas" },
    ],
  },
  {
    id: 2,
    title: {
      en: "International College Program Completion Certificate",
      pt: "Certificado de Conclusão do International College Program",
    },
    issuer: "Walt Disney World",
    date: "2025",
    category: "general",
    image: "/images/certificados/certificadoDisney.png",
    credentialUrl: "",
    description: {
      en: "Official certificate of completion for the Disney international work-exchange program.",
      pt: "Certificado oficial de conclusão do programa de intercâmbio cultural e de trabalho da Disney.",
    },
    skills: [
      { en: "Communication", pt: "Comunicação" },
      { en: "Teamwork", pt: "Trabalho em Equipe" },
      { en: "Customer Service", pt: "Atendimento ao Cliente" },
    ],
  },
  {
    id: 3,
    title: "React JS 19 & Next.js 15",
    issuer: "",
    date: "2025",
    category: "development",
    image: "/images/certificados/certificadoReact.jpg",
    credentialUrl: "",
    description: {
      en: "Modern front-end development with React 19 and Next.js 15, including component architecture and server-side rendering.",
      pt: "Desenvolvimento front-end moderno com React 19 e Next.js 15, incluindo arquitetura de componentes e renderização no servidor.",
    },
    skills: ["React", "Next.js"],
  },
  {
    id: 4,
    title: {
      en: "Complete C# Development Course",
      pt: "Curso Completo de Desenvolvimento C#",
    },
    issuer: "",
    date: "2025",
    category: "development",
    image: "/images/certificados/certificadoC.png",
    credentialUrl: "",
    description: {
      en: "Object-oriented programming, .NET fundamentals, and building robust back-end applications in C#.",
      pt: "Programação orientada a objetos, fundamentos de .NET e desenvolvimento de aplicações back-end robustas em C#.",
    },
    skills: ["C#", ".NET"],
  },
  {
    id: 5,
    title: "SQL Server 2017 — Expert Developer",
    issuer: "",
    date: "2025",
    category: "data",
    image: "/images/certificados/certificadoSql.png",
    credentialUrl: "",
    description: {
      en: "Advanced database development with SQL and T-SQL, including queries, stored procedures, and performance optimization.",
      pt: "Desenvolvimento avançado de banco de dados com SQL e T-SQL, incluindo consultas, stored procedures e otimização de desempenho.",
    },
    skills: ["SQL Server", "T-SQL"],
  },
];

const categoryConfig = {
  all: { label: { en: "All", pt: "Todos" }, icon: Sparkles },
  development: { label: { en: "Development", pt: "Desenvolvimento" }, icon: Code2 },
  data: { label: { en: "Data", pt: "Dados" }, icon: Database },
  general: { label: { en: "General", pt: "Geral" }, icon: GraduationCap },
};

const categories = Object.keys(categoryConfig);

const CertificateMedal = ({ Icon }) => (
  <div className="relative h-16 w-16 shrink-0">
    <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent,hsl(var(--primary)),transparent_35%)] animate-spin [animation-duration:3s]" />
    <div className="absolute inset-[3px] rounded-full bg-card flex items-center justify-center">
      <Icon className="text-primary" size={26} />
    </div>
  </div>
);

const CertificateCard = ({ cert, onOpen }) => {
  const { t } = useLanguage();
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [10, -10]), {
    stiffness: 250,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-10, 10]), {
    stiffness: 250,
    damping: 20,
  });
  const shineX = useTransform(mouseX, [0, 1], ["0%", "100%"]);
  const shineY = useTransform(mouseY, [0, 1], ["0%", "100%"]);
  const shineBackground = useMotionTemplate`radial-gradient(circle at ${shineX} ${shineY}, rgba(167,139,250,0.35), transparent 55%)`;

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const Icon = categoryConfig[cert.category]?.icon ?? Award;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => onOpen(cert)}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-xs transition-shadow duration-300 hover:shadow-[0_10px_40px_rgba(139,92,246,0.25)]"
      >
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: shineBackground }}
        />

        <div
          className="relative flex items-start gap-4"
          style={{ transform: "translateZ(30px)" }}
        >
          <CertificateMedal Icon={Icon} />

          <div className="min-w-0">
            <h3
              className="truncate text-lg font-bold leading-tight"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              {t(cert.title)}
            </h3>
            {cert.issuer && (
              <p className="mt-1 text-sm text-muted-foreground">
                {cert.issuer}
              </p>
            )}
            {cert.date && (
              <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar size={12} />
                {cert.date}
              </div>
            )}
          </div>
        </div>

        <p
          className="relative mt-4 line-clamp-2 text-sm text-muted-foreground"
          style={{ transform: "translateZ(20px)" }}
        >
          {t(cert.description)}
        </p>

        <div
          className="relative mt-4 flex flex-wrap items-center justify-between gap-2"
          style={{ transform: "translateZ(20px)" }}
        >
          <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium capitalize text-primary">
            {t(categoryConfig[cert.category]?.label) ?? cert.category}
          </span>
          <span className="text-xs font-medium text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {t({ en: "View certificate", pt: "Ver certificado" })} &rarr;
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
};

const CertificateModal = ({ cert, onClose }) => {
  const { t } = useLanguage();
  if (!cert) return null;
  const Icon = categoryConfig[cert.category]?.icon ?? Award;

  return (
    <motion.div
      className="fixed inset-0 z-100 flex items-center justify-center bg-background/80 p-4 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative w-full max-w-lg rounded-2xl border border-primary/30 bg-card p-8 shadow-[0_0_60px_rgba(139,92,246,0.3)]"
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label={t({ en: "Close", pt: "Fechar" })}
          className="absolute right-4 top-4 rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <X size={20} />
        </button>

        {cert.image ? (
          <div className="relative mb-6 overflow-hidden rounded-xl border border-primary/30 shadow-[0_0_40px_rgba(139,92,246,0.25)]">
            <motion.img
              src={cert.image}
              alt={t(cert.title)}
              className="w-full object-cover"
              initial={{ opacity: 0, scale: 1.08, filter: "blur(16px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            />
            <motion.div
              className="pointer-events-none absolute inset-0 mix-blend-overlay"
              style={{
                background:
                  "linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.6) 48%, rgba(255,255,255,0.6) 52%, transparent 65%)",
              }}
              initial={{ x: "-130%" }}
              animate={{ x: "130%" }}
              transition={{ duration: 0.9, delay: 0.25, ease: "easeInOut" }}
            />
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-background/80 px-2.5 py-1 text-[11px] font-medium text-primary backdrop-blur-sm"
            >
              <BadgeCheck size={12} />
              {t({ en: "Certificate", pt: "Certificado" })}
            </motion.div>
          </div>
        ) : (
          <div className="mb-6 flex justify-center">
            <div className="relative h-24 w-24">
              <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent,hsl(var(--primary)),transparent_35%)] animate-spin [animation-duration:4s]" />
              <div className="absolute inset-[4px] rounded-full bg-card flex items-center justify-center">
                <Icon className="text-primary" size={40} />
              </div>
            </div>
          </div>
        )}

        <h3
          className="text-center text-2xl font-bold"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          {t(cert.title)}
        </h3>
        {(cert.issuer || cert.date) && (
          <p className="mt-1 text-center text-muted-foreground">
            {[cert.issuer, cert.date].filter(Boolean).join(" · ")}
          </p>
        )}

        <p className="mt-6 text-center text-sm text-muted-foreground">
          {t(cert.description)}
        </p>

        {cert.skills?.length > 0 && (
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {cert.skills.map((skill) => (
              <TechBadge tech={t(skill)} key={t(skill)} />
            ))}
          </div>
        )}

        {cert.credentialUrl && (
          <div className="mt-8 flex justify-center">
            <a
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cosmic-button flex items-center gap-2"
            >
              {t({ en: "Verify Credential", pt: "Verificar Credencial" })}{" "}
              <ExternalLink size={16} />
            </a>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

export const CertificatesSection = () => {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("all");
  const [selected, setSelected] = useState(null);

  const filtered = certificates.filter(
    (cert) => activeCategory === "all" || cert.category === activeCategory
  );

  return (
    <section id="certificates" className="relative py-24 px-4">
      <div className="container mx-auto max-w-5xl">
        <h2
          className="mb-4 text-center text-3xl font-bold md:text-4xl"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          {t({ en: "My", pt: "Meus" })}{" "}
          <span className="text-primary text-glow">
            {t({ en: "Certificates", pt: "Certificados" })}
          </span>
        </h2>

        <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
          {t({
            en: "A collection of courses and certifications I've earned along the way. Hover a badge to inspect it, click to see the full details.",
            pt: "Uma coleção de cursos e certificações que conquistei pelo caminho. Passe o mouse sobre um card para inspecioná-lo e clique para ver todos os detalhes.",
          })}
        </p>

        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {categories.map((category) => {
            const { label, icon: Icon } = categoryConfig[category];
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium capitalize transition-all duration-300 ${
                  isActive
                    ? "border-primary bg-primary text-primary-foreground shadow-[0_0_15px_rgba(139,92,246,0.4)]"
                    : "border-border bg-secondary/50 text-foreground/80 hover:border-primary/50 hover:text-primary"
                }`}
              >
                <Icon size={14} />
                {t(label)}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {filtered.map((cert) => (
            <CertificateCard key={cert.id} cert={cert} onOpen={setSelected} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-12 text-center text-muted-foreground">
            {t({ en: "No certificates in this category yet.", pt: "Ainda não há certificados nesta categoria." })}
          </p>
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <CertificateModal cert={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
};
