'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Image from 'next/image';

type StepKey = 'step1' | 'step2';

type Step = {
  key: StepKey;
  label: string;
  headline: string;
  paragraphs: (v: Vars) => ReactNode[]; // kurze Absätze
  imageSrc?: string;
};

type Vars = {
  startDate7y: string;
  bankName: string;
  firstYearRatePct: number;
  nextYearsRatePct: number;
  nextYearsCount: number;
  totalNominalPct: number;
  stateBonus2018Pct: number;
};

// dezente Hervorhebung: semibold, in Dark Mode weiß; in Light Mode nur semibold
const Em: React.FC<{ children: ReactNode }> = ({ children }) => (
  <span className="font-semibold dark:text-white">{children}</span>
);

// stabile Datumsformatierung (de-AT), rein clientseitig genutzt
function formatDate(d: Date) {
  try {
    return d.toLocaleDateString('de-AT', { year: 'numeric', month: 'long', day: '2-digit' });
  } catch {
    // Fallback
    return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`;
  }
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
      <p key="p1" suppressHydrationWarning>
        Abschluss am {v.startDate7y} bei <Em>{v.bankName}</Em>. Start mit Aktionszins, danach variabel; 2018 gab es eine staatliche Prämie.
      </p>,
      <p key="p2">
        Prüfung: Jahr 1 solide, die folgenden Jahre sehr niedrig verzinst. Insgesamt konservativ und stark zinsabhängig.
      </p>,
      <p key="p3">
        Entscheidung: Wechsel mit neuro-via in ein Morgan-Stanley-Forstwirtschafts-Mandat (Zielrendite ca. <Em>12 % p.a.</Em>) – langfristig, mit klaren Risiko-/Liquiditätsrahmen.
      </p>,
    ],
  },
  {
    key: 'step2',
    label: 'Lebensversicherung',
    headline: 'Case 2 – Lebensversicherung',
    paragraphs: (v) => [
      <p key="p1">
        Klassische Polizze bei <Em>{v.bankName}</Em>, sicherheitsorientiert; Kosten, Garantiezins und Überschuss sind maßgeblich.
      </p>,
      <p key="p2">
        Analyse: Nettorendite unter Erwartung in Niedrigzinsphasen; Opportunitätskosten gegenüber kapitalmarktnahen Alternativen.
      </p>,
      <p key="p3">
        Neuaufstellung: Thematisches Investment (Forstwirtschaft) über Morgan Stanley mit Zielgröße ca. <Em>8 % p.a.</Em>, passend zu Horizont und Risikoprofil.
      </p>,
    ],
  },
];

export default function CasesPage() {
  const [active, setActive] = useState<StepKey>('step1');
  const [mounted, setMounted] = useState(false);
  const [vars, setVars] = useState<Vars | null>(null);

  // A11y-IDs für Tabs
  const tabIds: Record<StepKey, string> = { step1: 'tab-step1', step2: 'tab-step2' };
  const panelIds: Record<StepKey, string> = { step1: 'panel-step1', step2: 'panel-step2' };

  // Variablen NUR nach Mount berechnen (verhindert SSR/CSR-Mismatch)
  useEffect(() => {
    setMounted(true);

    // clientseitige Zeit + zufälliger Tag (1–28) -> stabil für den Client
    const now = new Date();
    const d = new Date(now);
    d.setFullYear(now.getFullYear() - 7);
    d.setDate(1 + Math.floor(Math.random() * 28));

    // Default-Werte; bankName wird je Step unten überschrieben
    const bankName = '—';
    const firstYearRatePct = 3.0;
    const nextYearsRatePct = 0.25;
    const nextYearsCount = 5;
    const totalNominalPct = computeTotalNominal(firstYearRatePct, nextYearsRatePct, nextYearsCount);
    const stateBonus2018Pct = 1.5;

    setVars({
      startDate7y: formatDate(d),
      bankName,
      firstYearRatePct,
      nextYearsRatePct,
      nextYearsCount,
      totalNominalPct,
      stateBonus2018Pct,
    });
  }, []);

  // Bank je Step:
  const bankByStep: Record<StepKey, string> = {
    step1: 'Erste Bank',
    step2: 'Wiener Städtische',
  };

  const step = STEPS.find((s) => s.key === active)!;

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-5xl flex-col gap-8 py-16 px-6 sm:px-10">
        {/* Tabs (quadratisch, ohne Rundungen) */}
        <div className="flex items-center gap-2" role="tablist" aria-label="Cases">
          {STEPS.map((s) => {
            const isActive = s.key === active;
            return (
              <button
                key={s.key}
                type="button"
                id={tabIds[s.key]}
                role="tab"
                aria-selected={isActive}
                aria-controls={panelIds[s.key]}
                onClick={() => setActive(s.key)}
                className={[
                  'h-10 px-4 text-sm font-medium border',
                  'bg-white text-zinc-800 dark:bg-zinc-900 dark:text-zinc-200',
                  'hover:bg-zinc-100 dark:hover:bg-zinc-800',
                  'border-zinc-200 dark:border-zinc-800',
                  'rounded-none',
                  'focus:outline-none focus:ring-2 focus:ring-offset-0 focus:ring-zinc-400 dark:focus:ring-zinc-600',
                  isActive ? 'outline outline-1 outline-zinc-400 dark:outline-zinc-600' : '',
                ].join(' ')}
              >
                {s.label}
              </button>
            );
          })}
        </div>

        {/* Panel */}
        <section
          id={panelIds[active]}
          role="tabpanel"
          aria-labelledby={tabIds[active]}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center"
          aria-live="polite"
        >
          {/* Text (links) */}
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              {step.headline}
            </h1>

            <div className="mt-4 space-y-4 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              {/* Bis gemountet & Variablen bereit sind: nichts potenziell mismatched rendern */}
              {mounted && vars
                ? step.paragraphs({
                    ...vars,
                    bankName: bankByStep[active], // <- hier pro Step setzen
                  })
                : null}
            </div>

            <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-500">
              Beispiele/Richtwerte; tatsächliche Konditionen abhängig von Vertrag, Zeitraum und Anbieter.
            </p>
          </div>

          {/* Bild/Placeholder (rechts, „hochgezogen“) */}
          <div className="relative">
            <div className="-mt-10 lg:-mt-16">
              {step.imageSrc ? (
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-zinc-200 dark:border-zinc-800 transition-transform hover:-translate-y-1">
                  <Image src={step.imageSrc} alt="" fill className="object-cover" priority />
                </div>
              ) : (
                <div className="aspect-[4/5] w-full bg-red-500/90 border border-red-700 dark:border-red-400 shadow-[0_10px_30px_rgba(220,38,38,0.35)] transition-transform hover:-translate-y-1" />
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
