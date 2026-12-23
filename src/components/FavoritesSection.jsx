import { motion } from "framer-motion";
import { Clapperboard, Gamepad2 } from "lucide-react";
import { useLanguage } from "@/i18n/useLanguage";

const ORBITRON = { fontFamily: "'Orbitron', sans-serif" };

// Covers are the official posters and box art, as shown on each title's
// Wikipedia page. `title` is an { en, pt } pair where the Brazilian release
// uses another name.
const shelves = [
  {
    id: "movies",
    label: { en: "Favorite movies", pt: "Filmes favoritos" },
    Icon: Clapperboard,
    aspect: "aspect-[2/3]",
    items: [
      {
        title: { en: "Forrest Gump", pt: "Forrest Gump: O Contador de Histórias" },
        year: 1994,
        cover: "/images/favorites/forrest-gump.jpg",
      },
      {
        title: { en: "Cars", pt: "Carros" },
        year: 2006,
        cover: "/images/favorites/cars.jpg",
      },
      {
        title: { en: "The Dark Knight", pt: "Batman: O Cavaleiro das Trevas" },
        year: 2008,
        cover: "/images/favorites/the-dark-knight.jpg",
      },
      {
        title: { en: "Good Will Hunting", pt: "Gênio Indomável" },
        year: 1997,
        cover: "/images/favorites/good-will-hunting.png",
      },
      {
        title: { en: "Se7en", pt: "Seven: Os Sete Crimes Capitais" },
        year: 1995,
        cover: "/images/favorites/se7en.jpg",
      },
    ],
  },
  {
    id: "games",
    label: { en: "Favorite games", pt: "Jogos favoritos" },
    Icon: Gamepad2,
    // box art is squarer than film posters
    aspect: "aspect-[4/5]",
    items: [
      {
        title: "Counter-Strike 2",
        year: 2023,
        cover: "/images/favorites/counter-strike-2.jpg",
      },
      {
        title: "God of War",
        year: 2005,
        cover: "/images/favorites/god-of-war.jpg",
      },
      {
        title: "God of War III",
        year: 2010,
        cover: "/images/favorites/god-of-war-3.jpg",
      },
      {
        title: "Grand Theft Auto V",
        year: 2013,
        cover: "/images/favorites/gta-v.png",
      },
      {
        title: "Elden Ring",
        year: 2022,
        cover: "/images/favorites/elden-ring.jpg",
      },
    ],
  },
];

const Cover = ({ item, aspect, index }) => {
  const { t } = useLanguage();
  const title = t(item.title);

  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: "easeOut" }}
      className="group"
    >
      <div
        className={`relative overflow-hidden rounded-xl ring-1 ring-primary/20 transition-all duration-500 group-hover:-translate-y-1.5 group-hover:ring-primary/60 group-hover:shadow-[0_18px_50px_-15px_rgba(139,92,246,0.6)] ${aspect}`}
      >
        <img
          src={item.cover}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {/* glass sheen, the same touch as the experience photos */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.14),transparent_40%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>

      <figcaption className="mt-3 text-center">
        <p className="text-sm font-semibold leading-snug text-foreground/85 transition-colors duration-300 group-hover:text-primary">
          {title}
        </p>
        <p className="mt-0.5 text-xs text-foreground/45">{item.year}</p>
      </figcaption>
    </motion.figure>
  );
};

export const FavoritesSection = () => {
  const { t } = useLanguage();

  return (
    <div className="mt-20 space-y-16">
      <div className="text-center">
        <p
          style={ORBITRON}
          className="text-[11px] font-medium uppercase tracking-[0.3em] text-primary"
        >
          {t({ en: "Off the clock", pt: "Fora do expediente" })}
        </p>
        <h3 className="mt-4 text-2xl font-semibold">
          {t({
            en: "What I watch and play",
            pt: "O que eu assisto e jogo",
          })}
        </h3>
      </div>

      {shelves.map(({ id, label, Icon, aspect, items }) => (
        <section key={id} aria-label={t(label)}>
          <h4 className="mb-6 flex items-center justify-center gap-2 text-sm font-medium uppercase tracking-[0.2em] text-foreground/60 sm:justify-start">
            <Icon size={16} className="text-primary" />
            {t(label)}
          </h4>

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
            {items.map((item, index) => (
              <Cover
                key={item.cover}
                item={item}
                aspect={aspect}
                index={index}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};
