import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { articlePath, type Article } from "@/lib/articles";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://app.syncrotime.com";
const baseUrl = (process.env.NEXT_PUBLIC_LANDING_URL || "https://syncrotime.com").replace(/\/$/, "");

export function ScheduleGuide({ article: g }: { article: Article }) {
  const url = `${baseUrl}${articlePath(g)}`;
  const schemas = [
    { "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.description, inLanguage: g.locale, mainEntityOfPage: url, author: { "@type": "Organization", name: "SyncroTime" } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: g.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "SyncroTime", item: `${baseUrl}/${g.locale}/` },
      { "@type": "ListItem", position: 2, name: g.navLabel, item: url },
    ] },
  ];
  const card = "rounded-3xl bg-white dark:bg-[#2C2C2E] border border-black/5 dark:border-white/10";
  const muted = "text-[#515154] dark:text-[#A1A1A6]";

  return (
    <div className="min-h-screen bg-[#F5F5F7] dark:bg-[#1C1C1E] text-[#1D1D1F] dark:text-[#F5F5F7] flex flex-col">
      {schemas.map((schema) => (
        <script key={schema["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <nav className="sticky top-0 z-50 flex items-center justify-between px-4 sm:px-6 py-3 bg-white/80 dark:bg-[#1C1C1E]/80 backdrop-blur-[20px] border-b border-black/5 dark:border-white/10">
        <Link href={`/${g.locale}/`} className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-2xl bg-white dark:bg-[#2C2C2E] border border-black/5 dark:border-white/10 p-1.5 shadow-sm flex items-center justify-center">
            <Image src="/logo.png" alt="" width={22} height={22} className="object-contain" />
          </span>
          <span className="text-lg font-bold tracking-tight font-heading">
            Syncro<span className="text-[#0066CC] dark:text-[#52A6FF]">Time</span>
          </span>
        </Link>
        <a href={`${APP_URL}/${g.locale}/register`} className="inline-flex items-center min-h-11 px-4 rounded-full bg-gradient-to-r from-[#007AFF] to-[#5856D6] text-white text-sm font-semibold">
          {g.ctaTrial}
        </a>
      </nav>

      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] mb-5 font-heading" style={{ textWrap: "balance" }}>{g.h1}</h1>
        <p className={`text-lg leading-relaxed ${g.note ? "mb-4" : "mb-12"} ${muted}`}>{g.intro}</p>
        {g.note && <p className={`text-sm leading-relaxed mb-10 ${muted}`}>{g.note}</p>}

        {g.table && (
          <div className={`${card} overflow-x-auto mb-12`} tabIndex={0} role="region" aria-label={g.table.caption}>
            <table className="w-full min-w-[34rem] text-sm text-left">
              <caption className="sr-only">{g.table.caption}</caption>
              <thead>
                <tr>
                  {g.table.head.map((h) => (
                    <th key={h} scope="col" className="p-4">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className={muted}>
                {g.table.rows.map(([first, ...rest]) => (
                  <tr key={first} className="border-t border-black/5 dark:border-white/10 align-top">
                    <th scope="row" className="p-4 font-semibold text-[#1D1D1F] dark:text-white">{first}</th>
                    {rest.map((cell, i) => (
                      <td key={i} className="p-4">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {g.steps.map((step) => (
          <section key={step.title} className="mb-10">
            <h2 className="text-2xl font-bold mb-3 font-heading">{step.title}</h2>
            {step.text.map((p) => (
              <p key={p} className={`leading-relaxed mb-3 ${muted}`}>{p}</p>
            ))}
          </section>
        ))}

        {g.checklist && (
        <section className={`${card} p-6 sm:p-8 mb-12`}>
          <h2 className="text-xl font-bold mb-4 font-heading">{g.checklistTitle}</h2>
          <ul className="space-y-3">
            {g.checklist.map((item) => (
              <li key={item} className={`flex gap-3 leading-relaxed ${muted}`}>
                <CheckCircle2 className="w-5 h-5 text-[#1F7A38] dark:text-[#34C759] shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
        )}

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-5 font-heading">{g.faqTitle}</h2>
          <div className="space-y-3">
            {g.faqs.map((f) => (
              <details key={f.q} className={`${card} p-5`}>
                <summary className="cursor-pointer font-semibold">{f.q}</summary>
                <p className={`mt-3 leading-relaxed ${muted}`}>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-[#1C1C1E] dark:bg-[#2C2C2E] text-white p-6 sm:p-10">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 font-heading">{g.ctaTitle}</h2>
          <p className="text-[#A1A1A6] mb-6 leading-relaxed">{g.ctaText}</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href={`${APP_URL}/${g.locale}/register`} className="inline-flex items-center justify-center gap-2 min-h-12 px-7 rounded-full bg-gradient-to-r from-[#007AFF] to-[#5856D6] text-white font-semibold">
              {g.ctaTrial}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <Link href={g.secondary.href} className="inline-flex items-center justify-center min-h-12 px-7 rounded-full border border-white/20 font-semibold">
              {g.secondary.label}
            </Link>
          </div>
        </section>
        {g.sources && (
          <p className={`mt-8 text-sm ${muted}`}>
            {g.sources.title}:{" "}
            {g.sources.links.map((l) => (
              <a key={l.url} href={l.url} rel="nofollow noopener" target="_blank" className="underline mr-3">{l.label}</a>
            ))}
          </p>
        )}
      </main>

      <LandingFooter locale={g.locale} />
    </div>
  );
}
