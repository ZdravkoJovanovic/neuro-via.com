import Image from "next/image";

export default function Home() {
  // Fortschritt 0–100 (später per State/Steps steuern)
  const progress = 0;

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />

        <div className="flex flex-col items-center gap-3 text-center sm:items-start sm:text-left">
          <h1 className="max-w-3xl text-3xl leading-9 tracking-tight text-zinc-800 dark:text-zinc-300">
            Willkommen bei <span>neuro-via</span> –{" "}
            <span className="bg-[linear-gradient(90deg,#D41189,#C95826)] bg-clip-text text-transparent">
              individuelle
            </span>{" "}
            Lösungen für{" "}
            <span className="bg-[linear-gradient(90deg,#D41189,#C95826)] bg-clip-text text-transparent">
              Privatkunden
            </span>
            .
          </h1>

          <p className="max-w-xl text-sm leading-6 text-zinc-500 dark:text-zinc-400">
            Diskret, klar strukturiert und unabhängig – Schritt für Schritt in Ihrem Tempo.
          </p>
        </div>

        {/* ACTION ROW: links Start-Button, rechts Fortschrittsleiste */}
        <div className="mt-6 flex w-full items-center gap-4">
          {/* Start-Button (rounded-2xl) */}
          <button
            type="button"
            className="flex font-semibold h-12 w-[158px] items-center justify-center rounded-2xl bg-foreground px-16 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
          >
            Lösungen
          </button>
        </div>
      </main>
    </div>
  );
}
