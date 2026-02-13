const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "kasia", label: "Kasia" },
  { id: "portfolio", label: "Portfolio" },
  { id: "testimonials", label: "Testimonials" },
  { id: "wedding", label: "Wedding" },
  { id: "booking", label: "Booking" },
  { id: "contact", label: "Contact" },
];

const linkMarkup = links
  .map(
    (link) =>
      `<a class="nav-link rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition hover:text-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500" href="#${link.id}" data-target="${link.id}">${link.label}</a>`,
  )
  .join("");

export function Navbar() {
  return `
    <header id="site-header" class="site-header fixed inset-x-0 top-0 z-50 border-b border-transparent bg-white/85 backdrop-blur-md">
      <div class="section-container flex h-20 items-center justify-between">
        <a href="#home" class="text-lg font-semibold tracking-tight text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500">
          Golden Photo Studio
        </a>

        <nav class="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          ${linkMarkup}
          <a href="tel:+919336981925" class="ml-2 rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-accent-600 hover:text-accent-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500">Call Now</a>
          <a href="#booking" class="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400">Book Session</a>
        </nav>

        <button
          id="menu-button"
          type="button"
          class="inline-flex items-center justify-center rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
          aria-label="Open navigation menu"
          aria-expanded="false"
          aria-controls="mobile-menu"
        >
          <span class="menu-open">Menu</span>
          <span class="menu-close hidden">Close</span>
        </button>
      </div>

      <div id="mobile-menu" class="mobile-drawer invisible border-t border-slate-200 bg-white opacity-0 lg:hidden" aria-hidden="true" hidden>
        <nav class="section-container flex flex-col gap-1 py-5" aria-label="Mobile navigation">
          ${linkMarkup}
          <a href="tel:+919336981925" class="mt-2 rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500">Call Now: +91 9336981925</a>
          <a href="#booking" class="rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400">Book Session</a>
        </nav>
      </div>
    </header>
  `;
}
