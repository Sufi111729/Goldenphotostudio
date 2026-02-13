export function Booking() {
  return `
    <section id="booking" class="section-padding reveal" data-delay="0">
      <div class="section-container">
        <p class="section-kicker">Book Now</p>
        <h2 class="section-title">Book Your Session</h2>
        <p class="section-subtitle">
          Schedule your photography session with Golden Photo Studio.
        </p>

        <div class="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <form id="booking-form" class="grid gap-4 sm:grid-cols-2" novalidate>
            <label class="field"><span>Full Name *</span><input required name="name" type="text" placeholder="Your full name" /></label>
            <label class="field"><span>Email Address *</span><input required name="email" type="email" placeholder="your@email.com" /></label>
            <label class="field sm:col-span-2"><span>Phone Number *</span><input required name="phone" type="tel" placeholder="+91 9876543210" /></label>
            <label class="field"><span>Shoot Type *</span>
              <select name="shootType" required>
                <option value="">Choose shoot type</option>
                <option>Wedding Photography</option>
                <option>Event Photography</option>
                <option>Portrait Session</option>
                <option>Product Photography</option>
                <option>Studio Shoot</option>
                <option>Other</option>
              </select>
            </label>
            <label class="field"><span>Preferred Date *</span><input required name="date" type="date" /></label>
            <label class="field sm:col-span-2"><span>Preferred Time *</span><input required name="time" type="time" /></label>
            <label class="field sm:col-span-2"><span>Special Requests</span><textarea name="message" rows="4" placeholder="Tell us anything specific..."></textarea></label>
            <div class="sm:col-span-2">
              <button type="submit" class="rounded-md bg-accent-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500">Submit Booking Request</button>
              <p id="booking-feedback" class="mt-3 text-sm text-slate-600" role="status" aria-live="polite"></p>
            </div>
          </form>
        </div>
      </div>
    </section>
  `;
}