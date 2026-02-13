export function Hero() {
  return `
    <section id="home" class="relative isolate overflow-hidden pt-20" aria-label="Hero section">
      <img
        src="/img/home.png"
        alt="Golden Photo Studio hero background"
        class="absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />
      <div class="absolute inset-0 bg-slate-950/60"></div>
      <div class="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/65 to-slate-900/35"></div>

      <div class="section-container relative grid min-h-[calc(100vh-5rem)] gap-10 py-20 lg:grid-cols-[1.15fr_0.85fr]">
        <div class="self-center text-white reveal" data-delay="0">
          <p class="mb-6 inline-flex rounded-full border border-white/35 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
            Est. 1980 | Professional Photography
          </p>
          <h1 class="text-balance text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            Emotions through photographs
          </h1>
          <p class="mt-6 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
            Professional Photography Services for Every Occasion. At Golden Photo Studio,
            we turn moments into timeless memories with wedding, birthday, product,
            and corporate photography.
          </p>

          <div class="mt-10 flex flex-wrap items-center gap-3">
            <a href="#booking" class="rounded-md bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Book a Session</a>
            <a href="#portfolio" class="rounded-md border border-white/60 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">View Portfolio</a>
            <a href="#contact" class="rounded-md border border-white/60 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Contact Us</a>
          </div>
        </div>

        <aside class="self-end pb-4 reveal" data-delay="120" aria-label="Studio quick highlights">
          <div class="grid gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm">
            <div class="rounded-lg bg-white/90 p-4 text-slate-900">
              <p class="text-xs uppercase tracking-[0.16em] text-slate-500">Location</p>
              <p class="mt-1 text-sm font-semibold">Kasia, Kushinagar</p>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div class="rounded-lg border border-white/20 bg-black/20 p-4 text-white">
                <p class="text-2xl font-semibold">45+</p>
                <p class="mt-1 text-xs uppercase tracking-wide text-white/80">Years Experience</p>
              </div>
              <div class="rounded-lg border border-white/20 bg-black/20 p-4 text-white">
                <p class="text-2xl font-semibold">100%</p>
                <p class="mt-1 text-xs uppercase tracking-wide text-white/80">Satisfaction</p>
              </div>
            </div>
            <a href="tel:+919336981925" class="inline-flex w-full items-center justify-center rounded-md bg-accent-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-700">Call Now: +91 9336981925</a>
          </div>
        </aside>
      </div>
    </section>
  `;
}