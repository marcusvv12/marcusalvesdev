import { useId } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/i18n/useLanguage";
import { cn } from "@/lib/utils";

const STRIPES = Array.from({ length: 13 }, (_, i) => i);

/** Split diagonally: the United States top-left, the United Kingdom bottom-right. */
const EnglishFlag = () => {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 30 30" className="h-full w-full" aria-hidden="true">
      <defs>
        <clipPath id={`${id}-us`}>
          <polygon points="0,0 30,0 0,30" />
        </clipPath>
        <clipPath id={`${id}-uk`}>
          <polygon points="30,0 30,30 0,30" />
        </clipPath>
      </defs>

      {/* United States */}
      <g clipPath={`url(#${id}-us)`}>
        {STRIPES.map((i) => (
          <rect
            key={i}
            y={(i * 30) / 13}
            width="30"
            height={30 / 13 + 0.05}
            fill={i % 2 === 0 ? "#B22234" : "#FFFFFF"}
          />
        ))}
        <rect width="15" height={(7 * 30) / 13} fill="#3C3B6E" />
        {[
          [2.5, 2.5], [6.5, 2.5], [10.5, 2.5],
          [4.5, 5.5], [8.5, 5.5], [12.5, 5.5],
          [2.5, 8.5], [6.5, 8.5], [10.5, 8.5],
          [4.5, 11.5], [8.5, 11.5],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="0.8" fill="#FFFFFF" />
        ))}
      </g>

      {/* United Kingdom */}
      <g clipPath={`url(#${id}-uk)`}>
        <rect width="30" height="30" fill="#012169" />
        <path d="M0,0 L30,30 M30,0 L0,30" stroke="#FFFFFF" strokeWidth="6" />
        <path d="M0,0 L30,30 M30,0 L0,30" stroke="#C8102E" strokeWidth="2" />
        <path d="M15,0 V30 M0,15 H30" stroke="#FFFFFF" strokeWidth="8" />
        <path d="M15,0 V30 M0,15 H30" stroke="#C8102E" strokeWidth="4.5" />
      </g>

      {/* seam between the two halves */}
      <path d="M30,0 L0,30" stroke="#FFFFFF" strokeWidth="1" />
    </svg>
  );
};

const BrazilFlag = () => (
  <svg viewBox="0 0 30 30" className="h-full w-full" aria-hidden="true">
    <rect width="30" height="30" fill="#009C3B" />
    <polygon points="2,15 15,4.5 28,15 15,25.5" fill="#FFDF00" />
    <circle cx="15" cy="15" r="6.2" fill="#002776" />
    <path
      d="M9.1,13.4 Q15,11.6 20.9,16.4"
      stroke="#FFFFFF"
      strokeWidth="1.1"
      fill="none"
    />
  </svg>
);

/**
 * EN ⇄ PT switch. The knob carries the current language's flag and slides to
 * its side; the code of the current language sits on the other side.
 */
export const LanguageToggle = ({ className }) => {
  const { lang, toggleLang } = useLanguage();
  const isPt = lang === "pt";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isPt}
      onClick={toggleLang}
      aria-label={isPt ? "Switch to English" : "Mudar para português"}
      title={isPt ? "Switch to English" : "Mudar para português"}
      className={cn(
        "relative flex h-8 w-[4.25rem] shrink-0 items-center rounded-full border border-primary/30 bg-secondary/60 p-1 backdrop-blur-sm transition-colors duration-300 hover:border-primary/70",
        isPt ? "justify-end" : "justify-start",
        className
      )}
    >
      <span
        className={cn(
          "pointer-events-none absolute text-[11px] font-bold tracking-widest text-foreground/70",
          isPt ? "left-2.5" : "right-2.5"
        )}
      >
        {isPt ? "PT" : "EN"}
      </span>

      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 32 }}
        className="relative z-10 block h-6 w-6 overflow-hidden rounded-full shadow-[0_0_10px_rgba(139,92,246,0.55)] ring-1 ring-white/30"
      >
        {isPt ? <BrazilFlag /> : <EnglishFlag />}
      </motion.span>
    </button>
  );
};
