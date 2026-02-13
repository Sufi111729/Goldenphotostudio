export function Contact() {
  return `
    <section id="contact" class="section-padding bg-slate-50 reveal" data-delay="0">
      <div class="section-container">
        <p class="section-kicker">Contact</p>
        <h2 class="section-title">Contact Us</h2>
        <p class="section-subtitle">
          Ready to capture your special moments? Contact us to discuss your photography needs.
        </p>

        <div class="mt-8 grid gap-4 md:grid-cols-2">
          <article class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 class="text-sm font-semibold uppercase tracking-wide text-slate-900">Studio Address</h3>
            <a href="https://maps.app.goo.gl/1dZMUeJcEoPTT31k9" target="_blank" rel="noopener noreferrer" class="mt-2 block text-sm leading-relaxed text-slate-600 hover:text-accent-700">
              Pandey Katra in front of<br />
              Govt Junior High School<br />
              Main Road, Gola Bazar Kasia<br />
              District Kushinagar<br />
              Pincode 274402, Uttar Pradesh India
            </a>
          </article>

          <article class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 class="text-sm font-semibold uppercase tracking-wide text-slate-900">Phone Numbers</h3>
            <p class="mt-2 text-sm text-slate-600">+91 9336981925</p>
            <h3 class="mt-4 text-sm font-semibold uppercase tracking-wide text-slate-900">Email</h3>
            <p class="mt-2 text-sm text-slate-600">goldenkasia@gmail.com</p>
            <h3 class="mt-4 text-sm font-semibold uppercase tracking-wide text-slate-900">Business Hours</h3>
            <p class="mt-2 text-sm text-slate-600">Mon-Sun: 10AM - 8PM</p>
            <p class="text-sm text-slate-600">Wednesday: By Appointment Only</p>
          </article>
        </div>

        <div class="mt-6 flex flex-wrap gap-3">
          <a href="tel:+919336981925" class="rounded-md bg-emerald-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-emerald-700">Call Now</a>
          <a href="#booking" class="rounded-md bg-accent-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-accent-700">Schedule Consultation</a>
        </div>
      </div>
    </section>
  `;
}