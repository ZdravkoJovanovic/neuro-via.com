import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0b1220] text-slate-200">
      {/* dezente Hintergrund-Atmosphäre */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(1200px_600px_at_70%_-10%,rgba(59,130,246,0.12),transparent_60%),radial-gradient(900px_400px_at_10%_-20%,rgba(14,116,144,0.10),transparent_60%)]" />

      <main className="relative mx-auto grid min-h-screen w-full max-w-6xl grid-cols-1 items-center gap-10 px-6 py-16 md:grid-cols-2 md:gap-16">
        {/* Left: Copy */}
        <div className="flex flex-col">
          <span className="text-xs uppercase tracking-[0.22em] text-slate-400">
            neuro-via
          </span>

          <h1 className="mt-3 text-3xl leading-tight text-slate-100 md:text-5xl md:leading-[1.15]">
            Individuelle Lösungen für{" "}
            <span className="font-semibold text-slate-50">Privatkunden</span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-6 text-slate-400 md:text-base">
            Diskret, strukturiert, unabhängig — in klaren Schritten und
            mit Fokus auf Ergebnisqualität.
          </p>

          {/* Action Row (quadratische Buttons) */}
          <div className="mt-8 flex items-center gap-3">
            <Link
              href="/cases"
              className="inline-flex h-11 items-center justify-center bg-slate-100 px-6 text-sm font-semibold text-[#0b1220]
                         transition-colors hover:bg-white active:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-300"
            >
              Lösungen
            </Link>

            <Link
              href="#"
              className="inline-flex h-11 items-center justify-center border border-slate-600/70 px-6 text-sm font-medium text-slate-200
                         transition-colors hover:border-slate-500 hover:text-white focus:outline-none focus:ring-2 focus:ring-slate-600/40"
            >
              Family office
            </Link>
          </div>

          <div className="mt-4 text-[11px] uppercase tracking-wider text-slate-500"></div>
        </div>

        {/* Right: Visual (mit Mastercard-Karte) */}
        <div className="relative">
          <div className="relative aspect-[4/3] w-full border border-slate-700/60 bg-[#0f172a] shadow-[0_30px_80px_rgba(2,6,23,0.55)]">
            {/* feiner Overlay-Glanz */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1220] via-transparent to-transparent opacity-40" />

            {/* Karte mittig platzieren */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[78%] max-w-md aspect-[1.586/1] bg-gradient-to-br from-[#0f172a] to-[#0b1220] border border-slate-700/60 shadow-[0_20px_60px_rgba(2,6,23,0.55)]">
                {/* Kartendetails */}
                <div className="h-full w-full p-5 flex flex-col">
                  {/* Top-Zeile */}
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-slate-400">
                    <span>Debit</span>
                    <span>Neuro-Via</span>
                  </div>

                  {/* Chip + Nummer */}
                  <div className="mt-6">
                    <div className="h-6 w-9 bg-gradient-to-br from-slate-300 to-slate-500 border border-slate-400" />
                    <div className="mt-4 text-slate-100 tracking-[0.35em] text-sm md:text-base select-none">
                      5353 2001 8820 0417
                    </div>
                    <div className="mt-2 flex gap-6 text-[10px] tracking-widest text-slate-400">
                      <div>
                        <div className="uppercase">Gültig bis</div>
                        <div className="text-slate-200">12/28</div>
                      </div>
                      <div>
                        <div className="uppercase">Inhaber</div>
                        <div className="text-slate-200">M. Muster</div>
                      </div>
                    </div>
                  </div>

                  {/* Mastercard-Logo */}
                  <div className="mt-auto flex items-end justify-end">
                    <div className="flex items-center gap-2">
                      {/* Zwei überlappende Kreise + zentrales Rechteck im Mastercard-Stil */}
                      <svg width="64" height="40" viewBox="0 0 64 40" aria-hidden="true">
                        {/* Links: Rot (#EB001B) */}
                        <circle cx="26" cy="20" r="12" fill="#EB001B" />
                        {/* Rechts: Orange (#F79E1B) */}
                        <circle cx="38" cy="20" r="12" fill="#F79E1B" />
                        {/* Überlappung: Rechteck (#FF5F00) */}
                        <rect x="31" y="8" width="2" height="24" fill="#FF5F00" />
                      </svg>
                      <span className="text-slate-200 font-semibold tracking-wide">mastercard</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
