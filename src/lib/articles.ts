/**
 * Artículos propios de la landing (guías y comparativas). Describen un método general y, al mencionar
 * SyncroTime, solo funciones que la plataforma ya tiene.
 */
import { GUIDE_SLUG, SCHEDULE_GUIDE } from "@/lib/scheduleGuide";
import { PT_GUIDE } from "@/lib/guidePt";
import { ASC_ALTERNATIVE } from "@/lib/ascAlternative";
import { BEST_SCHOOLS, BEST_UNIVERSITIES } from "@/lib/bestGenerators";
import type { Locale } from "@/lib/universityPage";

export interface Article {
  locale: Locale;
  slug: string;
  title: string;
  description: string;
  navLabel: string;
  h1: string;
  intro: string;
  /** Aviso visible bajo la introducción (autoría y fecha de revisión). */
  note?: string;
  table?: { caption: string; head: readonly string[]; rows: readonly (readonly string[])[] };
  steps: readonly { title: string; text: readonly string[] }[];
  checklistTitle?: string;
  checklist?: readonly string[];
  faqTitle: string;
  faqs: readonly { q: string; a: string }[];
  ctaTitle: string;
  ctaText: string;
  ctaTrial: string;
  secondary: { href: string; label: string };
  /** Versiones por país (hreflang). Cada página enlazada debe declarar las mismas. */
  languages?: Record<string, string>;
  sources?: { title: string; links: readonly { url: string; label: string }[] };
}

export const articlePath = (a: Pick<Article, "locale" | "slug">) => `/${a.locale}/${a.slug}/`;

export const ARTICLES: readonly Article[] = [
  {
    ...SCHEDULE_GUIDE,
    locale: "es",
    slug: GUIDE_SLUG,
    faqTitle: "Preguntas frecuentes",
    secondary: { href: "/es/horarios-universitarios/", label: "Horarios universitarios" },
  },
  PT_GUIDE,
  ASC_ALTERNATIVE,
  BEST_SCHOOLS,
  BEST_UNIVERSITIES,
];
