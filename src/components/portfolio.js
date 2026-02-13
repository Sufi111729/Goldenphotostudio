import { portfolioItems } from "../data/portfolio.js";

const filters = ["All", "Wedding", "Portrait", "Events", "Products", "Studio"];

export function Portfolio() {
  return `
    <section id="portfolio" class="section-padding reveal" data-delay="0">
      <div class="section-container">
        <p class="section-kicker">Portfolio</p>
        <h2 class="section-title">Our Portfolio</h2>
        <p class="section-subtitle">
          Browse through our collection of weddings, portraits, events, products, and studio work.
        </p>

        <div class="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Portfolio filters">
          ${filters
            .map(
              (filter, index) => `
                <button
                  class="portfolio-filter rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-700 transition hover:border-accent-600 hover:text-accent-700 ${
                    index === 0
                      ? "is-active border-accent-600 bg-accent-50 text-accent-700"
                      : ""
                  }"
                  data-filter="${filter}"
                  aria-pressed="${index === 0 ? "true" : "false"}"
                >
                  ${filter}
                </button>
              `,
            )
            .join("")}
        </div>

        <div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          ${portfolioItems
            .map(
              (item) => `
                <article class="portfolio-card card-interactive overflow-hidden rounded-2xl border border-slate-200 bg-white" data-category="${item.category}">
                  <button class="portfolio-preview group relative block aspect-[4/3] w-full overflow-hidden text-left" data-id="${item.id}">
                    <img
                      src="${item.image}"
                      alt="${item.title}"
                      class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                      data-fallback="${item.fallbackImage}"
                    />
                    <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3 text-white">
                      <p class="text-sm font-medium">${item.title}</p>
                    </div>
                    <span class="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-1 text-[11px] font-semibold text-slate-700">${item.category}</span>
                  </button>
                  <div class="flex items-center justify-between p-3 text-xs text-slate-500">
                    <span>Likes: ${item.likes}</span>
                    <span>Views: ${item.views}</span>
                  </div>
                </article>
              `,
            )
            .join("")}
        </div>

        <div class="mt-8 text-center">
          <button class="rounded-md border border-accent-600 px-5 py-2 text-sm font-medium text-accent-700 transition hover:bg-accent-600 hover:text-white">
            View More
          </button>
        </div>
      </div>
    </section>
  `;
}