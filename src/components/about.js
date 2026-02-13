export function About() {
  return `
    <section id="about" class="section-padding reveal" data-delay="0">
      <div class="section-container grid gap-12 lg:grid-cols-2 lg:items-center">
        <div class="reveal" data-delay="40">
          <p class="section-kicker">About Us</p>
          <h2 class="section-title">The Golden Photo Studio Legacy</h2>
          <p class="section-subtitle">
            Preserving memories with timeless elegance since 1980 in Kasia, Kushinagar.
          </p>

          <div class="mt-6 space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
            <p>
              Founded in 1980, Golden Photo Studio has been the trusted choice for families
              in Kasia and beyond. We specialize in capturing life's most precious
              moments with a blend of traditional craftsmanship and modern techniques.
            </p>
            <p>
              Our studio takes pride in creating heirloom-quality photographs that stand
              the test of time. Each image is carefully composed and processed to preserve
              your memories with the dignity they deserve.
            </p>
          </div>

          <div class="mt-8 grid grid-cols-2 gap-4 text-sm">
            <div class="rounded-lg border border-slate-200 p-4"><strong class="block text-slate-900">Est. 1980</strong><span class="text-slate-600">45+ Years of Excellence</span></div>
            <div class="rounded-lg border border-slate-200 p-4"><strong class="block text-slate-900">Trusted</strong><span class="text-slate-600">Serving Generations</span></div>
            <div class="rounded-lg border border-slate-200 p-4"><strong class="block text-slate-900">Passionate</strong><span class="text-slate-600">Artistic Vision</span></div>
            <div class="rounded-lg border border-slate-200 p-4"><strong class="block text-slate-900">Professional</strong><span class="text-slate-600">Studio Quality</span></div>
          </div>
        </div>

        <figure class="reveal relative mx-auto w-full max-w-sm" data-delay="90">
          <img src="/img/woner.jpg" alt="Golden Photo Studio owner portrait" class="aspect-[3/4] w-full rounded-2xl object-cover shadow-soft" loading="lazy" />
          <figcaption class="absolute -bottom-4 -right-4 rounded-md border border-slate-200 bg-white px-4 py-3 text-xs font-medium text-slate-700 shadow-soft">
            Since 1980 | Family Owned
          </figcaption>
        </figure>
      </div>
    </section>
  `;
}