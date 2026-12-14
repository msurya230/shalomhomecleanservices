import { useEffect, useState } from 'react'
import {
  aboutFeatures,
  gallery,
  img,
  nav,
  reasons,
  services,
  site,
  stats,
  testimonials,
} from '../data/site'
import { EnquiryForm } from './EnquiryForm'

const colorClasses: Record<string, string> = {
  'brand-blue': 'bg-white ring-4 ring-sky-300/60',
  'brand-orange': 'bg-white ring-4 ring-brand-orange/70',
  'brand-green': 'bg-white ring-4 ring-brand-green/70',
}

function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (!('IntersectionObserver' in window)) return
    els.forEach((el) => el.classList.add('reveal'))
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled || open ? 'bg-white/95 shadow-lg backdrop-blur' : 'bg-white/80 backdrop-blur-sm'}`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5">
        <a href="#home" className="flex items-center gap-3" aria-label={site.name}>
          <img
            src={img('logo.jpeg', 240)}
            alt="Shalom Cleaning Services logo"
            width={110}
            height={62}
            className="h-14 w-auto rounded-lg object-contain"
          />
        </a>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-8">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="relative text-sm font-semibold uppercase tracking-wide text-slate-700 transition hover:text-brand-blue after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-brand-orange after:transition-all hover:after:w-full"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={`tel:${site.phone}`}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-blue to-brand-blue-dark px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-blue/30 transition hover:-translate-y-0.5"
          >
            📞 {site.phone} 
          </a>
          <a
            href={`tel:${site.phone1}`}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-blue to-brand-blue-dark px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-blue/30 transition hover:-translate-y-0.5"
          >
            📞 {site.phone1}
          </a>
           <a
            href={`mailto:${site.email}`}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-blue to-brand-blue-dark px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-blue/30 transition hover:-translate-y-0.5"
          >
            ✉️ {site.email}
          </a>
          <button
            type="button"
            className="lg:hidden grid h-11 w-11 place-items-center rounded-xl border border-slate-200 text-2xl"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="lg:hidden border-t bg-white px-5 pb-5">
          <ul className="flex flex-col">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-slate-100 py-3 font-semibold text-slate-700"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={`tel:${site.phone}`} className="btn-primary mt-4 w-full">
            📞 Call {site.phoneDisplay}
          </a>
        </nav>
      )}
    </header>
  )
}

const bubbles = [
  { left: '8%', size: 26, dur: 14, delay: 0 },
  { left: '22%', size: 14, dur: 11, delay: 3 },
  { left: '38%', size: 36, dur: 18, delay: 6 },
  { left: '55%', size: 18, dur: 12, delay: 1 },
  { left: '70%', size: 30, dur: 16, delay: 4 },
  { left: '84%', size: 12, dur: 10, delay: 7 },
  { left: '93%', size: 22, dur: 15, delay: 2 },
]

function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen flex-col justify-center overflow-hidden pt-28 pb-10 text-white"
    >
      <img
        src={img('hero.png', 1920)}
        srcSet={`${img('hero.png', 900)} 900w, ${img('hero.png', 1400)} 1400w, ${img('hero.png', 1920)} 1920w`}
        sizes="100vw"
        alt=""
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-blue-dark/95 via-brand-blue/80 to-brand-blue/20" />
      {bubbles.map((b, i) => (
        <span
          key={i}
          className="bubble"
          style={{
            left: b.left,
            width: b.size,
            height: b.size,
            animationDuration: `${b.dur}s`,
            animationDelay: `${b.delay}s`,
          }}
        />
      ))}
      <div className="mx-auto w-full max-w-7xl px-5">
        <div className="max-w-2xl">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-orange-light/40 bg-brand-orange/20 px-4 py-1.5 text-sm font-semibold text-brand-orange-light">
            ⭐ Trusted Home Cleaning Experts in all over Vijayawada
          </span>
          <h1 className="font-display text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">
            Sparkling Clean Homes,{' '}
            <span className="text-brand-orange-light">Peaceful</span>{' '}
            <span className="text-brand-green">Living.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/85">
            Our Shalom Home Cleaning Services in Vijayawada We were delivering professional deep cleaning
            for homes, kitchens, bathrooms, sofas and offices — with trained and Top rated
            staff with Quality services provided to our clients, safe products and spotless results every time .
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#contact" className="btn-primary">
              Book a Service →
            </a>
            <a href={`tel:${site.phone}`} className="btn-outline">
              📞 {site.phoneDisplay}
            </a>
          </div>
        </div>
        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-white/20 bg-white/10 p-5 text-center backdrop-blur-md"
            >
              <p className="font-display text-4xl font-extrabold text-brand-orange-light">
                {s.value}
              </p>
              <p className="text-sm text-white/90">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="bg-white py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2">
        <div data-reveal className="relative">
          <div className="absolute -top-5 -left-5 h-full w-full rounded-3xl border-4 border-brand-orange" />
          <div className="absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-brand-green/30 blur-2xl" />
          <img
            src={img('about.png', 900)}
            alt="Shalom cleaning team in uniform with cleaning supplies"
            loading="lazy"
            className="relative aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl"
          />
          <div className="animate-float absolute -bottom-8 left-6 rounded-2xl bg-white p-4 shadow-xl sm:left-auto sm:right-8">
            <p className="font-display text-3xl font-extrabold text-brand-blue">100%</p>
            <p className="text-sm font-semibold text-slate-600">Satisfaction Guaranteed</p>
          </div>
        </div>
        <div data-reveal>
          <span className="badge">About Us</span>
          <h2 className="section-title mt-4">
            Your Trusted <span className="splash">Cleaning</span> Partner in Vijayawada
          </h2>
          <p className="mt-6 text-slate-600">
            At Shalom Home Cleaning Services, we believe a clean home brings
            peace and healthy life — at your home based on our Shalom home clean services in Vijayawada, that’s what <em>Shalom home clean services </em> means. 
            We deliver our services of professional deep cleaning and pest control for homes, apartments, villas, offices and commercial spaces all over vijayawada.
          </p>
          <p className="mt-4 text-slate-600">
            Our trained professionals use eco-friendly products and modern
            equipment to make every nook and corner spotless. From 1 BHK flats
            to large villas, every job gets the same care and attention to
            detail.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-4">
            {aboutFeatures.map((f) => (
              <li key={f} className="flex items-center gap-3 font-medium">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-green/15 text-brand-green">
                  ✓
                </span>
                {f}
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn-primary mt-10">
            Get a Free Quote
          </a>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="relative bg-brand-cream py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div data-reveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="badge">Our Services</span>
          <h2 className="section-title mt-4">
            What We <span className="text-brand-orange">Offer</span>
          </h2>
          <p className="mt-4 text-slate-600">
            Complete cleaning solutions tailored to your home and workplace.
          </p>
        </div>
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <article
              key={s.title}
              data-reveal
              className="group overflow-hidden rounded-3xl bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-blue/15"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={img(s.image, 600)}
                  alt={s.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <span className="absolute -bottom-6 left-5 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-orange to-[#ff6a1f] text-2xl shadow-lg">
                  {s.icon}
                </span>
              </div>
              <div className="p-6 pt-9">
                <h3 className="font-display text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {s.description}
                </p>
                <a
                  href="#contact"
                  className="mt-4 inline-block text-sm font-bold text-brand-blue transition group-hover:text-brand-orange"
                >
                  Book now →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-blue to-brand-blue-dark py-24 text-white">
      <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-brand-orange/30 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-brand-green/25 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5">
        <div data-reveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-xs font-bold uppercase tracking-widest">
            Why Choose Us
          </span>
          <h2 className="mt-4 font-display text-4xl font-extrabold sm:text-5xl">
            Reasons to Pick <span className="text-brand-orange-light">Shalom</span>
          </h2>
          <p className="mt-4 text-white/80">
            We go the extra mile so you can relax in a fresh, healthy home.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r) => (
            <div
              key={r.title}
              data-reveal
              className="rounded-3xl border border-white/15 bg-white/10 p-7 text-center backdrop-blur transition hover:-translate-y-1 hover:bg-white/15"
            >
              <span
                className={`mx-auto grid h-16 w-16 place-items-center rounded-2xl text-3xl ${colorClasses[r.color]}`}
              >
                {r.icon}
              </span>
              <h3 className="mt-5 font-display text-xl font-bold">{r.title}</h3>
              <p className="mt-2 text-sm text-white/80">{r.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  const [active, setActive] = useState<number | null>(null)
  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowRight') setActive((a) => (a === null ? a : (a + 1) % gallery.length))
      if (e.key === 'ArrowLeft')
        setActive((a) => (a === null ? a : (a - 1 + gallery.length) % gallery.length))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  return (
    <section id="gallery" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div data-reveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="badge">Our Work</span>
          <h2 className="section-title mt-4">
            Service <span className="text-brand-green">Gallery</span>
          </h2>
          <p className="mt-4 text-slate-600">
            A look at the sparkling results our team delivers every day.
          </p>
        </div>
        <div className="grid auto-rows-[220px] grid-cols-2 gap-4 md:grid-cols-4">
          {gallery.map((g, i) => (
            <button
              key={g.label}
              type="button"
              data-reveal
              onClick={() => setActive(i)}
              className={`group relative overflow-hidden rounded-2xl ${g.wide ? 'col-span-2' : ''}`}
            >
              <img
                src={img(g.image, g.wide ? 900 : 500)}
                alt={g.label}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-brand-ink/80 via-transparent to-transparent opacity-80 transition group-hover:opacity-100" />
              <span className="absolute bottom-3 left-4 text-left font-semibold text-white">
                {g.label}
              </span>
            </button>
          ))}
        </div>
      </div>
      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={gallery[active].label}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4"
          onClick={() => setActive(null)}
        >
          <figure className="max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={img(gallery[active].image, 1400)}
              alt={gallery[active].label}
              className="max-h-[80vh] w-auto rounded-2xl"
            />
            <figcaption className="mt-3 flex items-center justify-between text-white">
              <span className="font-semibold">{gallery[active].label}</span>
              <span className="flex gap-2">
                <button
                  type="button"
                  aria-label="Previous image"
                  className="h-10 w-10 rounded-full bg-white/15 hover:bg-white/25"
                  onClick={() => setActive((active - 1 + gallery.length) % gallery.length)}
                >
                  ‹
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  className="h-10 w-10 rounded-full bg-white/15 hover:bg-white/25"
                  onClick={() => setActive((active + 1) % gallery.length)}
                >
                  ›
                </button>
                <button
                  type="button"
                  aria-label="Close"
                  className="h-10 w-10 rounded-full bg-brand-orange hover:bg-brand-orange-light"
                  onClick={() => setActive(null)}
                >
                  ✕
                </button>
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  )
}

function Reviews() {
  return (
    <section id="reviews" className="bg-brand-cream py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div data-reveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="badge">Testimonials</span>
          <h2 className="section-title mt-4">
            What Our <span className="text-brand-blue">Clients Say</span>
          </h2>
          <p className="mt-4 text-slate-600">
              Shalom Home Cleaning Services is proud to share real reviews from real customers who trust us-because Happy homes and happy families are our best advertisement!
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <figure
              key={t.name}
              data-reveal
              className="relative rounded-3xl bg-white p-7 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
            >
              <span className="absolute -top-4 right-6 font-display text-7xl leading-none text-brand-orange/30">
                “
              </span>
              <p className="text-brand-orange" aria-label="5 out of 5 stars">
                ★★★★★
              </p>
              <blockquote className="mt-3 text-sm leading-relaxed text-slate-700">
                {t.text}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span
                  className={`grid h-11 w-11 place-items-center rounded-full font-bold text-white ${['bg-brand-blue', 'bg-brand-orange', 'bg-brand-green', 'bg-brand-blue-dark'][i % 4]}`}
                >
                  {t.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-semibold">{t.name}</span>
                  <span className="text-xs text-slate-500">{t.when}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const items = [
    { icon: '📞', title: 'Phone Number', lines: [site.phoneDisplay], href: `tel:${site.phone}` },
    {
      icon: '💬',
      title: 'WhatsApp',
      lines: [site.phoneDisplay],
      href: `https://wa.me/${site.whatsapp}`,
    },
    { icon: '🕗', title: 'Working Hours', lines: site.hours },
  ]
  return (
    <section id="contact" className="relative overflow-hidden bg-white py-24">
      <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-brand-orange/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5">
        <div data-reveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="badge">Get In Touch</span>
          <h2 className="section-title mt-4">
            Book Your <span className="splash">Service</span>
          </h2>
          <p className="mt-4 text-slate-600">
            Tell us what needs cleaning — we’ll call back with a free quote with in 30 minutes.
          </p>
        </div>
        <div className="grid gap-10 lg:grid-cols-5">
          <div data-reveal className="lg:col-span-2">
            <div className="rounded-3xl bg-gradient-to-br from-brand-blue to-brand-blue-dark p-8 text-white shadow-2xl shadow-brand-blue/30">
              <h3 className="font-display text-2xl font-extrabold">
                Contact Information
              </h3>
              <p className="mt-2 text-sm text-white/80">
                Reach out directly — we’re always ready to help with your
                cleaning needs.
              </p>
              <ul className="mt-8 space-y-6">
                {items.map((it) => (
                  <li key={it.title} className="flex gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/15 text-xl">
                      {it.icon}
                    </span>
                    <div>
                      <p className="font-semibold">{it.title}</p>
                      {it.lines.map((l) =>
                        it.href ? (
                          <a key={l} href={it.href} className="block text-sm text-white/85 hover:text-brand-orange-light">
                            {l}
                          </a>
                        ) : (
                          <p key={l} className="text-sm text-white/85">
                            {l}
                          </p>
                        ),
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              <a
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hi Shalom, I would like to book a cleaning service.')}`}
                target="_blank"
                rel="noreferrer"
                className="mt-8 flex items-center justify-center gap-2 rounded-full bg-brand-green px-6 py-3.5 font-semibold text-white shadow-lg transition hover:-translate-y-0.5"
              >
                💬 Chat on WhatsApp
              </a>
            </div>
          </div>
          <div data-reveal className="lg:col-span-3">
            <EnquiryForm />
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-brand-ink pt-16 pb-8 text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-4">
        <div className="md:col-span-1">
          <img
            src={img('logo.jpeg', 400)}
            alt="Shalom Cleaning Services logo"
            loading="lazy"
            className="w-48 rounded-xl"
          />
          <p className="mt-4 text-sm">
            Shalom Home Cleaning Services is one of Vijayawada's top choices for home deep cleaning, office cleaning, pest control, and AC cleaning—
            delivering a spotless, safe, peaceful, and healthy environment with top-rated staff.
          </p>
        <div class="mt-8 border-t border-white/15 pt-6"><p class="font-semibold">Follow Us</p><ul class="flex flex-wrap gap-3 mt-3" aria-label="Follow us on social media"><li><a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook (opens in a new tab)" title="Facebook" class="grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/20 transition hover:-translate-y-0.5 hover:ring-transparent motion-reduce:transition-none motion-reduce:hover:translate-y-0 hover:bg-[#1877F2]"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07Z"></path></svg></a></li>
        <li><a href="https://www.instagram.com/shalomhomecleaning?utm_source=qr&gwpx=MWw2MmtkeWZxMGhpeQ==" target="_blank" rel="noopener noreferrer" aria-label="Instagram (opens in a new tab)" title="Instagram" class="grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/20 transition hover:-translate-y-0.5 hover:ring-transparent motion-reduce:transition-none motion-reduce:hover:translate-y-0 hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF]"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.64-.07-4.85s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16ZM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98 1.28.06 1.69.07 4.95.07s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.7 21.31.27 16.95.07 15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z"></path></svg></a></li>
          <li><a href="https://www.youtube.com/@homecleanservicesinvijayawada" target="_blank" rel="noopener noreferrer" aria-label="YouTube (opens in a new tab)" title="YouTube" class="grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/20 transition hover:-translate-y-0.5 hover:ring-transparent motion-reduce:transition-none motion-reduce:hover:translate-y-0 hover:bg-[#FF0000]"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z"></path></svg></a></li>
          <li><a href="https://x.com/" target="_blank" rel="noopener noreferrer" aria-label="Twitter (opens in a new tab)" title="Twitter" class="grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/20 transition hover:-translate-y-0.5 hover:ring-transparent motion-reduce:transition-none motion-reduce:hover:translate-y-0 hover:bg-black"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.63 7.58H.48l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41Z"></path></svg></a></li>
        </ul>
        </div>
       </div> 
      <div>
          <h4 className="font-display text-lg font-bold text-white">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:text-brand-orange-light">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display text-lg font-bold text-white">Our Services</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {services.slice(0, 6).map((s) => (
              <li key={s.title}>
                <a href="#services" className="hover:text-brand-orange-light">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display text-lg font-bold text-white">Contact Us</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li> 🏠 Near Vishal mega Mart,Ajith Singh Nagar, Vijayawada, Andhra Pradesh-520015
            </li>            
            <li>
              📞 <a href={`tel:${site.phone}`} className="hover:text-brand-orange-light">{site.phoneDisplay}</a>
            </li>
            {site.hours.map((h) => (
              <li key={h}>🕗 {h}</li>
            ))}
          </ul>
        <a href="https://www.google.com/maps/place/Shalom+Home+%2F+House+Cleaning+Services+in+vijayawada/@16.5463085,80.6382502,20.53z/data=!4m14!1m7!3m6!1s0x3a35ef54797a4d37:0xa41a2b283a8b21e0!2sShalom+Home+%2F+House+Cleaning+Services+in+vijayawada!8m2!3d16.5462918!4d80.6384274!16s%2Fg%2F11_28vvkqw!3m5!1s0x3a35ef54797a4d37:0xa41a2b283a8b21e0!8m2!3d16.5462918!4d80.6384274!16s%2Fg%2F11_28vvkqw?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D" target="_blank"  rel="noopener noreferrer" > 
         <img
            src={img('location.jpg', 500)}
            alt="Find our location on Google Maps"
            loading="lazy"
            className="w-48 rounded-xl"
          /> </a> 
      </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-2 border-t border-white/10 px-5 pt-6 text-xs sm:flex-row">
        <p>© {new Date().getFullYear()} {site.name}. All Rights Reserved.</p>
        <p>
         Caring with<span className="text-brand-orange">♥</span>for clean and peaceful homes in Vijayawada
        </p>
      </div>
    </footer>
  )
}

function FloatingButtons() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <div className="fixed right-5 bottom-5 z-40 flex flex-col items-center gap-3">
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
        tabIndex={showTop ? 0 : -1}
        aria-hidden={!showTop}
        className={`grid h-12 w-12 place-items-center rounded-full border border-yellow-300 bg-brand-yellow text-brand-ink shadow-xl transition hover:scale-110 hover:bg-yellow-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400 motion-reduce:transition-none ${
          showTop ? 'opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
      <a
        href={`https://wa.me/${site.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="grid h-14 w-14 place-items-center rounded-full bg-brand-green text-2xl shadow-xl transition hover:scale-110"
      >
        💬
      </a>
      <a
        href={`tel:${site.phone}`}
        aria-label={`Call ${site.phoneDisplay}`}
        className="grid h-14 w-14 place-items-center rounded-full bg-brand-orange text-2xl shadow-xl transition hover:scale-110"
      >
        📞
      </a>
    </div>
  )
}

export function MarketingPage() {
  useReveal()
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyUs />
        <Gallery />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  )
}
