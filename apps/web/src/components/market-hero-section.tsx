import Image from "next/image";

const FLOW_START_ANCHOR = "tarot-start";

export function MarketHeroSection() {
  return (
    <section
      className="relative isolate overflow-hidden border-b border-amber-900/15 bg-linear-to-b from-amber-950 via-violet-950 to-zinc-950 text-amber-50"
      aria-labelledby="market-hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgb(251 191 36 / 0.35), transparent 45%), radial-gradient(circle at 80% 10%, rgb(167 139 250 / 0.3), transparent 40%), radial-gradient(circle at 50% 100%, rgb(120 53 15 / 0.4), transparent 55%)",
        }}
        aria-hidden
      />
      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:flex-row lg:items-center lg:gap-12 lg:py-20">
        <div className="relative mx-auto w-full max-w-md shrink-0 lg:mx-0 lg:max-w-sm">
          <div className="relative aspect-4/5 w-full overflow-hidden rounded-2xl border border-amber-400/25 bg-zinc-900/60 shadow-[0_0_0_1px_rgb(251_191_36/0.08),0_25px_50px_-12px_rgb(0_0_0/0.5)] ring-1 ring-inset ring-amber-200/10">
            <Image
              src="/hero.PNG"
              alt="Цыган Дима — атмосфера уличного гадания с золотым лоском"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 384px"
              priority
            />
          </div>
          <p className="mt-3 text-center text-xs font-medium uppercase tracking-[0.2em] text-amber-200/70 lg:text-left">
            Легенда района · онлайн-версия
          </p>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-5 text-center lg:text-left">
          <h1
            id="market-hero-heading"
            className="text-balance text-2xl font-semibold tracking-tight text-amber-50 drop-shadow-sm sm:text-3xl lg:text-4xl lg:leading-[1.15]"
          >
            Добро пожаловать к цыгану Диме! Всю правду расскажу, не обману,
            золотой мой!
          </h1>
          <p className="max-w-2xl text-pretty text-base leading-relaxed text-amber-100/85 sm:text-lg lg:mx-0 lg:max-w-none">
            Карты не врут, врёшь только ты себе, когда говоришь, что не хочешь
            узнать судьбу. Позолоти ручку — узнай, что завтра принесёт!
          </p>
          {/* <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href={`#${FLOW_START_ANCHOR}`}
              className="inline-flex min-h-12 w-full max-w-xs items-center justify-center rounded-full bg-linear-to-r from-amber-400 via-amber-300 to-amber-500 px-6 text-center text-sm font-semibold text-amber-950 shadow-lg shadow-amber-900/30 ring-1 ring-amber-200/60 transition hover:from-amber-300 hover:via-amber-200 hover:to-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200 sm:w-auto sm:max-w-none sm:px-8 sm:text-base"
            >
              Позолотить ручку (Узнать судьбу)
            </a>
            <span className="text-xs text-amber-200/60 sm:text-sm">
              Юмор — бесплатно. Расклад — по кнопке ниже.
            </span>
          </div> */}
        </div>
      </div>
    </section>
  );
}
