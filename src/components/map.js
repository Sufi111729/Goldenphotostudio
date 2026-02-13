export function MapSection() {
  return `
    <section id="map" class="pb-20 reveal" data-delay="0" aria-label="Studio location map">
      <div class="section-container">
        <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 class="text-2xl font-semibold text-slate-900">Visit Our Studio</h2>
          <p class="mt-2 text-sm text-slate-600">
            Our studio is located at PWV8+QQ Kasia Bazaar, Uttar Pradesh, easily accessible from the main road in Kasia.
          </p>
          <div class="mt-5 flex flex-wrap gap-3">
            <a href="https://maps.app.goo.gl/1dZMUeJcEoPTT31k9" target="_blank" rel="noopener noreferrer" class="rounded-md bg-accent-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-accent-700">Get Directions</a>
            <a href="https://maps.app.goo.gl/1dZMUeJcEoPTT31k9" target="_blank" rel="noopener noreferrer" class="rounded-md border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700 transition hover:border-accent-600 hover:text-accent-700">View on Map</a>
          </div>
        </div>
      </div>
    </section>
  `;
}