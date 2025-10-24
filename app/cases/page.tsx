'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';

type StepKey = 'step1' | 'step2';

type Step = {
  key: StepKey;
  label: string;
  headline: string;
  // kurze Absätze (max. 2–3 Sätze)
  paragraphs: (v: Vars) => JSX.Element[];
  imageSrc?: string;
};

type Vars = {
  startDate7y: string;
  bankName: string;
  firstYearRatePct: number;    // z. B. 3
  nextYearsRatePct: number;    // z. B. 0.25
  nextYearsCount: number;      // z. B. 5
  totalNominalPct: number;     // grob kumuliert
  stateBonus2018Pct: number;   // z. B. 1.5
};

// dezente Hervorhebung für Bank/Zahlen
const Em: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="font-semibold text-[#C95826] dark:text-[#FFA97B]">{children}</span>
);

function formatDate(d: Date) {
  return d.toLocaleDateString('de-AT', { year: 'numeric', month: 'long', day: '2-digit' });
}

function computeTotalNominal(firstYearPct: number, nextYearsPct: number, years: number) {
  const first = 1 + firstYearPct / 100;
  const rest = Math.pow(1 + nextYearsPct / 100, years);
  return (first * rest - 1) * 100; // in %
}

const STEPS: Step[] = [
  {
    key: 'step1',
    label: 'Bausparer',
    headline: 'Case 1 – Bausparer',
    paragraphs: (v) => [
      (
        <p key="p1">
          Abschluss am <Em>{v.startDate7y}</Em> bei <Em>{v.bankName}</Em>.
          Start mit Aktionszins <Em>{v.firstYearRatePct.toFixed(2)} %</Em>, danach variabel <Em>{v.nextYearsRatePct.toFixed(2)} % p.a.</Em>.
          2018 galt eine staatliche Prämie von <Em>{v.stateBonus2018Pct.toFixed(1)} %</Em>.
        </p>
      ),
      (
        <p key="p2">
          Prüfung: Jahr 1 ca. <Em>{v.firstYearRatePct.toFixed(2)} %</Em>, die nächsten <Em>{v.nextYearsCount}</Em> Jahre je
          <Em> {v.nextYearsRatePct.toFixed(2)} % p.a.</Em>. Ergebnis: konservativ und zinsabhängig.
        </p>
      ),
      (
        <p key="p3">
          Entscheidung: Wechsel gemeinsam mit neuro-via in ein Morgan-Stanley-Forstwirtschafts-Mandat
          (Zielrendite ca. <Em>10 % p.a.</Em>) – langfristig, mit klaren Risiko-/Liquiditätsrahmen.
        </p>
      ),
    ],
  },
  {
    key: 'step2',
    label: 'Lebensversicherung',
    headline: 'Case 2 – Lebensversicherung',
    paragraphs: (v) => [
      (
        <p key="p1">
          Klassische Polizze bei <Em>{v.bankName}</Em>, sicherheitsorientiert. Relevanz von Kosten, Garantiezins und Überschuss.
        </p>
      ),
      (
        <p key="p2">
          Analyse: Nettorendite unter Erwartung in Niedrigzinsphasen; Opportunitätskosten gegenüber kapitalmarktnahen Alternativen steigen.
        </p>
      ),
      (
        <p key="p3">
          Neuaufstellung: Thematisches Investment (Forstwirtschaft) über Morgan Stanley mit Ziel ca. <Em>10 % p.a.</Em>,
          passend zum Horizont und Risikoprofil.
        </p>
      ),
    ],
  },
];

export default function CasesPage() {
  const [active, setActive] = useState<StepKey>('step1');

  // === Variablen ===
  const vars: Vars = useMemo(() => {
    const now = new Date();
    const d = new Date(now);
    d.setFullYear(now.getFullYear() - 7);
    d.setDate(1 + Math.floor(Math.random() * 28));

    const bankName = 'BANK X'; // << hier echten Namen einsetzen
    const firstYearRatePct = 3.0;
    const nextYearsRatePct = 0.25;
    const nextYearsCount = 5;
    const totalNominalPct = computeTotalNominal(firstYearRatePct, nextYearsRatePct, nextYearsCount);
    const stateBonus2018Pct = 1.5;

    return {
      startDate7y: formatDate(d),
      bankName,
      firstYearRatePct,
      nextYearsRatePct,
      nextYearsCount,
      totalNominalPct,
      stateBonus2018Pct,
    };
  }, []);

  const step = STEPS.find((s) => s.key === active)!;

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-5xl flex-col gap-8 py-16 px-6 sm:px-10">
        {/* Tabs (quadratisch, ohne Rundungen) */}
        <div className="flex items-center gap-2">
          {STEPS.map((s) => {
            const isActive = s.key === active;
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => setActive(s.key)}
                className={[
                  'h-10 px-4 text-sm font-medium border',
                  'bg-white text-zinc-800 dark:bg-zinc-900 dark:text-zinc-200',
                  'hover:bg-zinc-100 dark:hover:bg-zinc-800',
                  'border-zinc-200 dark:border-zinc-800',
                  'rounded-none', // projektweite Vorgabe
                  isActive ? 'outline outline-1 outline-zinc-400 dark:outline-zinc-600' : '',
                ].join(' ')}
              >
                {s.label}
              </button>
            );
          })}
        </div>

        {/* Content: links Text, rechts Bild/Div */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center" aria-live="polite">
          {/* Text (links) */}
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              {step.headline}
            </h1>

            <div className="mt-4 space-y-4 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              {step.paragraphs(vars)}
            </div>

            <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-500">
              Beispiele/Richtwerte; tatsächliche Konditionen abhängig von Vertrag, Zeitraum und Anbieter.
            </p>
          </div>

          {/* Bild/Placeholder (rechts, „hochgezogen“) */}
          <div className="relative">
            <div className="-mt-10 lg:-mt-16">
              {step.imageSrc ? (
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-zinc-200 dark:border-zinc-800">
                  <Image src={step.imageSrc} alt="" fill className="object-cover" priority />
                </div>
              ) : (
                <div className="aspect-[4/5] w-full bg-red-500/90 border border-red-700 dark:border-red-400 shadow-[0_10px_30px_rgba(220,38,38,0.35)]" />
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
