const items = [
  { number: "45+", label: "Years Experience" },
  { number: "Since 1980", label: "Serving with Trust" },
  { number: "100%", label: "Customer Satisfaction" },
  { number: "All Events", label: "Coverage" },
];

export function Stats() {
  return `
    <section class="bg-slate-950 text-white" aria-label="Studio highlights">
      <div class="section-container grid grid-cols-2 gap-3 py-10 sm:grid-cols-4">
        ${items
          .map(
            (item) => `
              <article class="rounded-md border border-white/20 bg-white/5 p-4 text-center">
                <p class="text-lg font-semibold sm:text-xl">${item.number}</p>
                <p class="mt-1 text-xs uppercase tracking-wide text-white/75">${item.label}</p>
              </article>
            `,
          )
          .join("")}
      </div>
    </section>
  `;
}