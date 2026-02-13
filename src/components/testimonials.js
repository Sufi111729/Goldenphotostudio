import { testimonials } from "../data/testimonials.js";

function ratingStars(count) {
  return new Array(count).fill("&#9733;").join("");
}

export function Testimonials() {
  return `
    <section id="testimonials" class="section-padding bg-slate-50 reveal" data-delay="0">
      <div class="section-container">
        <p class="section-kicker">Testimonials</p>
        <h2 class="section-title">Client Testimonials</h2>
        <p class="section-subtitle">
          Hear from our valued clients about their experiences with Golden Photo Studio.
        </p>

        <div class="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div class="testimonial-slider" aria-live="polite">
            ${testimonials
              .map(
                (item, index) => `
                <article class="testimonial-item ${index === 0 ? "is-active" : ""}" data-index="${index}">
                  <div class="flex flex-col gap-5 sm:flex-row sm:items-center">
                    <img src="${item.image}" alt="${item.name}" class="h-20 w-20 rounded-full object-cover ring-4 ring-amber-100" loading="lazy" />
                    <div>
                      <p class="text-amber-500" aria-label="${item.rating} out of 5 stars">${ratingStars(item.rating)}</p>
                      <blockquote class="mt-2 text-base italic text-slate-700">"${item.content}"</blockquote>
                      <p class="mt-3 text-sm font-semibold text-slate-900">${item.name}</p>
                      <p class="text-xs text-accent-700">${item.role}</p>
                      <p class="text-xs text-slate-500">${item.location}</p>
                    </div>
                  </div>
                </article>
              `,
              )
              .join("")}
          </div>

          <div class="mt-6 flex items-center justify-between gap-4">
            <button class="testimonial-prev rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-accent-600 hover:text-accent-700" aria-label="Previous testimonial">Previous</button>
            <div class="testimonial-dots flex gap-2" role="tablist" aria-label="Testimonial slides"></div>
            <button class="testimonial-next rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-accent-600 hover:text-accent-700" aria-label="Next testimonial">Next</button>
          </div>
        </div>
      </div>
    </section>
  `;
}