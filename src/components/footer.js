export function Footer() {
  return `
    <footer class="border-t border-slate-200 bg-slate-950 text-slate-100">
      <div class="section-container grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <h2 class="text-lg font-semibold tracking-tight">Golden Photo Studio</h2>
          <p class="mt-3 text-sm leading-relaxed text-slate-300">
            Capturing life's precious moments since 1980 in Kasia, Kushinagar.
          </p>
          <p class="mt-4 text-xs uppercase tracking-[0.2em] text-accent-100">Emotions through photographs</p>
        </div>

        <div>
          <h3 class="text-sm font-semibold uppercase tracking-wide text-slate-200">Quick Links</h3>
          <ul class="mt-3 space-y-2 text-sm text-slate-300">
            <li><a href="#about" class="transition hover:text-accent-100">About</a></li>
            <li><a href="#services" class="transition hover:text-accent-100">Services</a></li>
            <li><a href="#portfolio" class="transition hover:text-accent-100">Portfolio</a></li>
            <li><a href="#testimonials" class="transition hover:text-accent-100">Testimonials</a></li>
            <li><a href="#contact" class="transition hover:text-accent-100">Contact</a></li>
          </ul>
        </div>

        <div>
          <h3 class="text-sm font-semibold uppercase tracking-wide text-slate-200">Contact Us</h3>
          <p class="mt-3 text-sm text-slate-300">Golden Photo Studio, Kasia, Kushinagar</p>
          <p class="mt-1 text-sm text-slate-300">+91 9336981925</p>
          <p class="mt-1 text-sm text-slate-300">goldenkasia@gmail.com</p>
          <a href="https://maps.app.goo.gl/1dZMUeJcEoPTT31k9" target="_blank" rel="noopener noreferrer" class="mt-4 inline-block text-sm text-accent-100 transition hover:text-white">Open Location Map</a>
        </div>
      </div>

      <div class="border-t border-slate-800">
        <div class="section-container flex flex-col items-center justify-between gap-3 py-5 text-xs text-slate-400 sm:flex-row">
          <p>Copyright <span id="current-year"></span> Golden Photo Studio</p>
          <p>Crafted by Muhammad Sufiyan</p>
        </div>
      </div>
    </footer>
  `;
}