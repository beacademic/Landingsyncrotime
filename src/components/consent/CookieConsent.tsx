"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";
import {
  OPEN_PREFERENCES_EVENT,
  initConsent,
  readConsent,
  saveConsent,
  trackRegisterClick,
  type ConsentChoice,
} from "@/lib/consent";

/**
 * Aviso de cookies: banner no bloqueante, con "Aceptar todas" y "Rechazar todas" de igual jerarquía, panel por
 * categoría y botón permanente para cambiar la elección. También aplica el consentimiento guardado al cargar.
 * Solo se dibuja en el navegador.
 */
const TEXT = {
  es: {
    title: "Su privacidad en este sitio",
    intro: "Usamos cookies de análisis y de marketing de Google solo si usted lo autoriza, para medir el uso del sitio y el resultado de nuestros anuncios. Si no elige, no se activa ninguna. Más información en la",
    policy: "Política de privacidad",
    accept: "Aceptar todas",
    reject: "Rechazar todas",
    choose: "Elegir cuáles",
    prefs: "Preferencias de cookies",
    close: "Cerrar",
    save: "Guardar selección",
    necessary: ["Necesarias", "Guardan en su navegador esta elección de cookies y no requieren consentimiento."],
    analytics: ["Análisis", "Nos permiten saber cómo se usa el sitio, con herramientas de Google, para mejorarlo."],
    marketing: ["Marketing", "Permiten medir el resultado de nuestros anuncios en Google Ads y mostrarle publicidad de SyncroTime en otros sitios."],
  },
  en: {
    title: "Your privacy on this site",
    intro: "We use Google analytics and marketing cookies only if you allow them, to measure how the site is used and how our ads perform. If you do not choose, none is activated. Read more in the",
    policy: "Privacy Policy",
    accept: "Accept all",
    reject: "Reject all",
    choose: "Choose which",
    prefs: "Cookie preferences",
    close: "Close",
    save: "Save selection",
    necessary: ["Necessary", "Store this cookie choice in your browser. They do not require consent."],
    analytics: ["Analytics", "Let us know how the site is used, with Google tools, so we can improve it."],
    marketing: ["Marketing", "Let us measure our Google Ads results and show you SyncroTime advertising on other sites."],
  },
  pt: {
    title: "Sua privacidade neste site",
    intro: "Usamos cookies de análise e de marketing do Google somente se você autorizar, para medir o uso do site e o resultado dos nossos anúncios. Se você não escolher, nenhum é ativado. Saiba mais na",
    policy: "Política de Privacidade",
    accept: "Aceitar todos",
    reject: "Rejeitar todos",
    choose: "Escolher quais",
    prefs: "Preferências de cookies",
    close: "Fechar",
    save: "Salvar seleção",
    necessary: ["Necessários", "Guardam no navegador esta escolha de cookies e não exigem consentimento."],
    analytics: ["Análise", "Permitem saber como o site é usado, com ferramentas do Google, para melhorá-lo."],
    marketing: ["Marketing", "Permitem medir o resultado dos nossos anúncios no Google Ads e mostrar publicidade do SyncroTime em outros sites."],
  },
} as const;

const buttonBase =
  "inline-flex items-center justify-center min-h-11 px-5 rounded-full text-sm font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007AFF]";
const equalButton = `${buttonBase} bg-[#1D1D1F] text-white dark:bg-white dark:text-[#1D1D1F]`;
const outlineButton = `${buttonBase} border border-black/20 dark:border-white/20`;
const surface = "bg-white text-[#1D1D1F] dark:bg-[#2C2C2E] dark:text-[#F5F5F7] border border-black/10 dark:border-white/10";
const muted = "text-[#515154] dark:text-[#A1A1A6]";

const NONE: ConsentChoice = { analytics: false, marketing: false };
const ALL: ConsentChoice = { analytics: true, marketing: true };

export function CookieConsent({ locale }: { locale: string }) {
  const t = TEXT[locale as keyof typeof TEXT] ?? TEXT.es;
  const ids = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [mounted, setMounted] = useState(false);
  const [decided, setDecided] = useState(true);
  const [choice, setChoice] = useState<ConsentChoice>(NONE);

  const storedChoice = useCallback((): ConsentChoice => {
    const stored = readConsent();
    return stored ? { analytics: stored.analytics, marketing: stored.marketing } : NONE;
  }, []);

  useEffect(() => {
    initConsent();
    // La elección guardada solo existe en el navegador: se lee después de montar.
    /* eslint-disable react-hooks/set-state-in-effect */
    setDecided(readConsent() !== null);
    setChoice(storedChoice());
    setMounted(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [storedChoice]);

  const openPreferences = useCallback(() => {
    setChoice(storedChoice());
    dialogRef.current?.showModal();
  }, [storedChoice]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a[href*="/register"]');
      if (link instanceof HTMLAnchorElement) trackRegisterClick(link.href, locale);
    };
    document.addEventListener("click", onClick, true);
    window.addEventListener(OPEN_PREFERENCES_EVENT, openPreferences);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener(OPEN_PREFERENCES_EVENT, openPreferences);
    };
  }, [locale, openPreferences]);

  const decide = (value: ConsentChoice) => {
    setChoice(value);
    setDecided(true);
    dialogRef.current?.close();
    saveConsent(value);
  };

  if (!mounted) return null;

  const categories = [
    { key: "necessary", text: t.necessary, checked: true, disabled: true },
    { key: "analytics", text: t.analytics, checked: choice.analytics, disabled: false },
    { key: "marketing", text: t.marketing, checked: choice.marketing, disabled: false },
  ] as const;

  return (
    <>
      {!decided && (
        <section
          aria-labelledby={`${ids}-title`}
          className={`fixed inset-x-3 bottom-3 z-[70] max-h-[85vh] overflow-y-auto rounded-3xl p-5 shadow-2xl sm:right-auto sm:max-w-md ${surface}`}
        >
          <h2 id={`${ids}-title`} className="mb-2 text-base font-bold">{t.title}</h2>
          <p className={`mb-4 text-sm leading-relaxed ${muted}`}>
            {t.intro}{" "}
            <Link href={`/${locale}/privacy/`} className="font-semibold text-[#0066CC] dark:text-[#52A6FF] underline underline-offset-2">
              {t.policy}
            </Link>
            .
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button type="button" className={equalButton} onClick={() => decide(ALL)}>{t.accept}</button>
            <button type="button" className={equalButton} onClick={() => decide(NONE)}>{t.reject}</button>
            <button type="button" className={`${outlineButton} col-span-2`} onClick={openPreferences}>{t.choose}</button>
          </div>
        </section>
      )}

      {decided && (
        <button
          type="button"
          onClick={openPreferences}
          aria-label={t.prefs}
          title={t.prefs}
          className={`fixed bottom-4 left-4 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full shadow-md cursor-pointer print:hidden ${surface}`}
        >
          <Cookie className="h-5 w-5" aria-hidden="true" />
        </button>
      )}

      <dialog
        ref={dialogRef}
        aria-labelledby={`${ids}-prefs`}
        className={`m-auto w-[min(92vw,34rem)] max-h-[90vh] overflow-y-auto rounded-3xl p-6 shadow-2xl backdrop:bg-black/40 ${surface}`}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 id={`${ids}-prefs`} className="text-xl font-bold">{t.prefs}</h2>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label={t.close}
            className="inline-flex h-11 w-11 -mr-2 -mt-2 items-center justify-center rounded-full cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div className="space-y-3">
          {categories.map(({ key, text: [label, description], checked, disabled }) => (
            <label key={key} className="flex items-start justify-between gap-4 rounded-2xl border border-black/10 dark:border-white/10 p-4">
              <span>
                <span className="block text-sm font-semibold">{label}</span>
                <span className={`mt-1 block text-xs leading-relaxed ${muted}`}>{description}</span>
              </span>
              <input
                type="checkbox"
                checked={checked}
                disabled={disabled}
                onChange={(e) => key !== "necessary" && setChoice((c) => ({ ...c, [key]: e.target.checked }))}
                className="mt-1 h-5 w-5 shrink-0 accent-[#007AFF]"
              />
            </label>
          ))}
        </div>
        <div className="mt-6 grid gap-2 sm:grid-cols-3">
          <button type="button" className={equalButton} onClick={() => decide(ALL)}>{t.accept}</button>
          <button type="button" className={equalButton} onClick={() => decide(NONE)}>{t.reject}</button>
          <button type="button" className={outlineButton} onClick={() => decide(choice)}>{t.save}</button>
        </div>
      </dialog>
    </>
  );
}
