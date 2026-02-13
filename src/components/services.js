import { services } from "../data/services.js";

export function Services() {
  return `
    <section id="services" class="section-padding bg-slate-50 reveal" data-delay="0">
      <div class="section-container">
        <p class="section-kicker">What We Offer</p>
        <h2 class="section-title">Our Photography Services</h2>
        <p class="section-subtitle">
          Professional photography services tailored to your unique needs, delivered
          with timeless elegance and technical excellence.
        </p>

        <div class="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          ${services
            .map(
              (service, index) => `
              <article class="card-interactive group rounded-2xl border ${
                service.popular
                  ? "border-accent-500 bg-white"
                  : "border-slate-200 bg-white"
              } p-6 shadow-sm reveal" data-delay="${Math.min(index * 35, 140)}">
                <div class="flex items-start justify-between gap-3">
                  <h3 class="text-lg font-semibold text-slate-900">${service.title}</h3>
                  ${
                    service.popular
                      ? '<span class="inline-block rounded-full bg-accent-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-accent-700">Most Popular</span>'
                      : ""
                  }
                </div>
                <p class="mt-3 text-sm leading-relaxed text-slate-600">${service.description}</p>
                <p class="mt-4 text-sm font-semibold text-accent-700">${service.price}</p>
                <ul class="mt-4 space-y-2 text-sm text-slate-600">
                  ${service.features
                    .map(
                      (item) =>
                        `<li class="flex items-center gap-2"><span class="h-1.5 w-1.5 rounded-full bg-accent-600"></span>${item}</li>`,
                    )
                    .join("")}
                </ul>
                <a href="tel:+919336981925" class="mt-6 inline-block rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition group-hover:bg-accent-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500">Call Now: +91 9336981925</a>
              </article>
            `,
            )
            .join("")}
        </div>

        <div class="mt-12 rounded-2xl bg-slate-900 p-8 text-center text-white reveal" data-delay="120">
          <h3 class="text-2xl font-semibold">Need a Custom Package?</h3>
          <p class="mx-auto mt-3 max-w-2xl text-sm text-slate-200">
            Every story is unique. Call us directly to discuss your custom photography needs.
          </p>
          <div class="mt-6 flex flex-wrap justify-center gap-3">
            <a href="tel:+919336981925" class="rounded-md bg-accent-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-accent-700">Call: +91 9336981925</a>
            <a href="mailto:goldenkasia@gmail.com" class="rounded-md border border-white/30 px-5 py-2 text-sm font-medium text-white transition hover:bg-white/10">Email: goldenkasia@gmail.com</a>
          </div>
        </div>
      </div>
    </section>
  `;
}