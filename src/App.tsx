import { useState, useEffect, useRef } from "react";

/* ─── tiny helpers ─── */
const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Products", href: "#products" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

function useScrolled(threshold = 10) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

/* ─── sub-components ─── */

function FadeSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, visible } = useFadeIn();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}
    >
      {children}
    </div>
  );
}

function Card({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-[0_4px_30px_rgba(0,0,0,0.07)] border border-stone-100 hover:shadow-[0_8px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col gap-4">
      <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 text-xl">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-stone-800">{title}</h3>
      <p className="text-stone-500 text-sm leading-relaxed">{text}</p>
    </div>
  );
}

/* ─── sections ─── */

function Navbar() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-stone-900/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-18 py-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <span className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white" stroke="currentColor" strokeWidth={2.5}>
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="text-white font-bold text-xl tracking-tight">LB Energia</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-stone-300 hover:text-amber-400 text-sm font-medium transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-2 bg-amber-500 hover:bg-amber-400 text-stone-900 font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors duration-200"
          >
            Get in touch
          </a>
        </nav>

        {/* Mobile burger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-1.5 p-2 group"
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${open ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${open ? "max-h-80 opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="bg-stone-900 border-t border-stone-700 px-6 pb-6 flex flex-col gap-4 pt-4">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-stone-300 hover:text-amber-400 text-base font-medium transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 bg-amber-500 hover:bg-amber-400 text-stone-900 font-semibold text-sm px-5 py-3 rounded-lg text-center transition-colors"
          >
            Get in touch
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-stone-900">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt=""
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900 via-stone-900/80 to-stone-900/30" />
      </div>

      {/* Decorative copper accent */}
      <div className="absolute top-1/3 right-[10%] w-72 h-72 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-[25%] w-48 h-48 rounded-full bg-amber-400/10 blur-2xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-28 pb-20 grid lg:grid-cols-2 gap-16 items-center w-full">
        <div>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-amber-400 text-sm font-medium">Based in Northern Italy</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6">
            Reliable Copper <br />
            <span className="text-amber-400">Solutions</span> for <br />
            Industrial Use
          </h1>
          <p className="text-stone-300 text-lg leading-relaxed mb-10 max-w-xl">
            LB Energia provides high-quality copper wire and related industrial solutions with a strong focus on reliability, technical expertise, and long-term customer partnerships.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-900 font-bold px-7 py-3.5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-amber-500/25 hover:-translate-y-0.5"
            >
              Get in touch
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-7 py-3.5 rounded-xl border border-white/20 transition-all duration-200 backdrop-blur-sm"
            >
              Learn more
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="hidden lg:flex flex-col gap-5 items-end">
          {[
            { value: "30+", label: "Years of expertise" },
            { value: "100%", label: "Copper purity standards" },
            { value: "EU", label: "Certified supply chain" },
          ].map((s) => (
            <div
              key={s.label}
              className="bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl px-8 py-5 text-right hover:bg-white/10 transition-colors duration-200 w-52"
            >
              <div className="text-3xl font-bold text-amber-400">{s.value}</div>
              <div className="text-stone-400 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-stone-500">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-stone-500 to-transparent" />
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <FadeSection>
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-4 py-1.5 mb-5">
                <span className="text-amber-600 text-sm font-medium">Who we are</span>
              </div>
              <h2 className="text-4xl font-bold text-stone-900 mb-6 leading-tight">
                About <span className="text-amber-500">LB Energia</span>
              </h2>
              <p className="text-stone-500 text-lg leading-relaxed mb-8">
                Based in Vimodrone (MI) and Collegno (To), LB Energia operates in the copper processing and industrial supply sector, offering selected materials and dependable service for customers who require consistent quality and technical know-how.
              </p>
              <p className="text-stone-500 leading-relaxed">
                Inspired by decades of experience in wire processing, the company is positioned to support industrial production with practical and efficient solutions — always with a focus on reliability and long-term partnerships.
              </p>
            </div>
            <div className="flex-1 grid grid-cols-1 gap-5">
              {[
                {
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  ),
                  title: "Industrial Know-How",
                  text: "Rooted in technical production and industrial material handling — precision and continuity are at the core of everything we do.",
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  ),
                  title: "Selected Raw Materials",
                  text: "We work with carefully vetted raw materials and trusted production networks for stable, reliable product performance.",
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  ),
                  title: "Customer-Oriented",
                  text: "Practical solutions, clear communication, and flexible supply formats tailored to your production needs.",
                },
              ].map((c) => (
                <div key={c.title} className="flex gap-4 p-5 rounded-2xl bg-stone-50 border border-stone-100 hover:border-amber-200 hover:bg-amber-50/30 transition-colors duration-200">
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
                    {c.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-800 mb-1">{c.title}</h3>
                    <p className="text-stone-500 text-sm leading-relaxed">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeSection>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "Copper Wire Supply",
      text: "Supply of copper wire for industrial processing, manufacturing, and technical use across different sectors. Consistent quality and reliable delivery timelines.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: "Custom Industrial Support",
      text: "Assistance in identifying suitable product configurations and supply formats according to your specific technical and operational requirements.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
        </svg>
      ),
      title: "Packaging & Delivery",
      text: "Flexible packaging and logistics options designed to support workshop and production line efficiency, with attention to safe handling.",
    },
  ];

  return (
    <section id="services" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <FadeSection>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-4 py-1.5 mb-5">
              <span className="text-amber-600 text-sm font-medium">What we do</span>
            </div>
            <h2 className="text-4xl font-bold text-stone-900 mb-4">Our Services</h2>
            <p className="text-stone-500 text-lg max-w-2xl mx-auto">
              LB Energia serves industrial customers looking for dependable copper-based products and related support for manufacturing, electrical, and technical applications.
            </p>
          </div>
        </FadeSection>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <FadeSection key={s.title}>
              <div style={{ transitionDelay: `${i * 100}ms` }}>
                <Card {...s} />
              </div>
            </FadeSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function Products() {
  const products = [
    {
      icon: "〰️",
      title: "Single Copper Wire",
      text: "Available in different gauges and conditions for industrial applications requiring durability, conductivity, and consistent performance.",
      specs: ["Soft annealed", "Hard drawn", "Various diameters"],
    },
    {
      icon: "🔀",
      title: "Stranded Copper",
      text: "Products designed for flexible and technical use where conductivity and structural integrity are essential to the application.",
      specs: ["High flexibility", "Class 2 & 5", "Custom stranding"],
    },
    {
      icon: "➖",
      title: "Flat Copper Conductors",
      text: "Industrial copper conductor formats suitable for specialized technical and production applications requiring specific cross-sections.",
      specs: ["Rectangular profile", "Busbar grade", "Custom widths"],
    },
  ];

  return (
    <section id="products" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <FadeSection>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-4 py-1.5 mb-5">
              <span className="text-amber-600 text-sm font-medium">Product range</span>
            </div>
            <h2 className="text-4xl font-bold text-stone-900 mb-4">Our Products</h2>
            <p className="text-stone-500 text-lg max-w-2xl mx-auto">
              Copper solutions designed for industrial continuity, suitable for a range of technical and production environments.
            </p>
          </div>
        </FadeSection>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((p, i) => (
            <FadeSection key={p.title}>
              <div
                style={{ transitionDelay: `${i * 100}ms` }}
                className="bg-white rounded-2xl border border-stone-100 shadow-[0_4px_30px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                <div className="h-2 bg-gradient-to-r from-amber-400 to-amber-600" />
                <div className="p-8">
                  <div className="text-4xl mb-4">{p.icon}</div>
                  <h3 className="text-xl font-bold text-stone-800 mb-3">{p.title}</h3>
                  <p className="text-stone-500 text-sm leading-relaxed mb-5">{p.text}</p>
                  <ul className="flex flex-col gap-2">
                    {p.specs.map((spec) => (
                      <li key={spec} className="flex items-center gap-2 text-sm text-stone-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <FadeSection>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-4 py-1.5 mb-5">
              <span className="text-amber-600 text-sm font-medium">Gallery</span>
            </div>
            <h2 className="text-4xl font-bold text-stone-900 mb-4">Our Products in Action</h2>
            <p className="text-stone-500 text-lg max-w-2xl mx-auto">
              A visual reference of the copper materials and formats we supply to industrial customers across Italy and beyond.
            </p>
          </div>
        </FadeSection>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { src: "/images/gallery-1.jpg", label: "Stranded Copper Wire" },
            { src: "/images/gallery-2.jpg", label: "Flat Copper Conductors" },
            { src: "/images/gallery-3.jpg", label: "Copper Wire Spools" },
          ].map((img, i) => (
            <FadeSection key={img.src}>
              <div
                style={{ transitionDelay: `${i * 100}ms` }}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-stone-200 shadow-md hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={img.src}
                  alt={img.label}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-white font-semibold">{img.label}</span>
                </div>
              </div>
            </FadeSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <FadeSection>
          <div className="bg-stone-900 rounded-3xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
              {/* Left – info */}
              <div className="p-12 lg:p-16 relative">
                <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
                <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-full px-4 py-1.5 mb-6">
                  <span className="text-amber-400 text-sm font-medium">Contact us</span>
                </div>
                <h2 className="text-4xl font-bold text-white mb-4">Let's talk about your project</h2>
                <p className="text-stone-400 mb-10 leading-relaxed">
                  Whether you need copper wire supply, technical advice, or a long-term industrial partnership — we're here to help.
                </p>

                <div className="flex flex-col gap-6">
                  {[
                    {
                      icon: (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      ),
                      label: "via Luigi Cadorna 69 20055 Vimodrone (MI)",
                      value: "Italy",
                    },
                    {
                      icon: (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      ),
                      label: "Email",
                      value: "info@lb-energia.it",
                    },
                    {
                      icon: (
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      ),
                      label: "Phone",
                      value: "Tel +39 392 164 6952",
                    },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <div className="text-stone-400 text-xs uppercase tracking-widest mb-0.5">{item.label}</div>
                        <div className="text-white font-medium">{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right – form */}
              <div className="bg-white/5 p-12 lg:p-16">
                <form
                  className="flex flex-col gap-5"
                  onSubmit={(e) => { e.preventDefault(); alert("Thank you! We'll be in touch soon."); }}
                >
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-stone-300 text-sm mb-2 block">First name</label>
                      <input
                        type="text"
                        required
                        placeholder="Marco"
                        className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-stone-500 focus:outline-none focus:border-amber-500 transition-colors text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-stone-300 text-sm mb-2 block">Last name</label>
                      <input
                        type="text"
                        required
                        placeholder="Rossi"
                        className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-stone-500 focus:outline-none focus:border-amber-500 transition-colors text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-stone-300 text-sm mb-2 block">Email</label>
                    <input
                      type="email"
                      required
                      placeholder="marco@company.it"
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-stone-500 focus:outline-none focus:border-amber-500 transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-stone-300 text-sm mb-2 block">Company</label>
                    <input
                      type="text"
                      placeholder="Your company name"
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-stone-500 focus:outline-none focus:border-amber-500 transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-stone-300 text-sm mb-2 block">Message</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Tell us about your requirements..."
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-stone-500 focus:outline-none focus:border-amber-500 transition-colors text-sm resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-400 text-stone-900 font-bold py-3.5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-amber-500/25 hover:-translate-y-0.5 mt-1"
                  >
                    Send message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </FadeSection>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-stone-900 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-lg bg-amber-500 flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-white" stroke="currentColor" strokeWidth={2.5}>
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="text-white font-bold">LB Energia</span>
        </div>

        <nav className="flex flex-wrap justify-center gap-6">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-stone-500 hover:text-amber-400 text-sm transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        <p className="text-stone-600 text-sm">© 2026 LB Energia PIVA 12158930011. All rights reserved.</p>
      </div>
    </footer>
  );
}

/* ─── root ─── */
export default function App() {
  return (
    <div className="font-sans antialiased">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Products />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}
