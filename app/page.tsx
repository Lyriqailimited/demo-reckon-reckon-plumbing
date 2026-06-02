import VoiceWidget from "@/components/VoiceWidget";

const SERVICES = [
  {
    icon: "🔧",
    title: "Copper & PEX Repiping",
    desc: "Full-home repiping with premium materials. We size, plan, and execute — typically in one day.",
  },
  {
    icon: "🚿",
    title: "Drain Cleaning & Repair",
    desc: "Stubborn clogs, slow drains, root intrusion — cleared fast with professional-grade equipment.",
  },
  {
    icon: "🔍",
    title: "Leak Detection",
    desc: "Non-invasive electronic leak detection. We find it before it finds your foundation.",
  },
  {
    icon: "🏗️",
    title: "Sewer Repair",
    desc: "Trenchless sewer repair and full replacements. Minimal disruption, maximum lifespan.",
  },
  {
    icon: "🔥",
    title: "Water Heater Service",
    desc: "Tank and tankless installation, repair, and replacement. Same-day service available.",
  },
  {
    icon: "🚽",
    title: "Full Fixture Service",
    desc: "Faucets, toilets, showers, garbage disposals — installed right or repaired for good.",
  },
];

const AREAS = [
  "Van Nuys",
  "Burbank",
  "Sherman Oaks",
  "Encino",
  "North Hollywood",
  "Northridge",
  "Reseda",
  "Santa Clarita",
  "Beverly Hills",
  "Santa Monica",
  "Woodland Hills",
  "Pasadena",
  "Simi Valley",
];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* ═══════════ HERO ═══════════ */}
      <section className="aurora-bg grain-overlay relative overflow-hidden">
        {/* Diagonal accent */}
        <div className="absolute -bottom-1 left-0 right-0 h-24 bg-[#FFF8F0]"
          style={{ clipPath: "polygon(0 60%, 100% 0, 100% 100%, 0 100%)" }} />

        <div className="relative z-10 mx-auto max-w-6xl px-5 pt-8 pb-32 sm:pt-12 sm:pb-40 lg:pt-16 lg:pb-48">
          {/* Top bar */}
          <nav className="flex items-center justify-between mb-16 sm:mb-20 animate-float-up">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-white/10 border-2 border-white/30 flex items-center justify-center">
                <span className="text-white text-lg font-display font-bold">R</span>
              </div>
              <div>
                <span className="text-white font-display text-lg font-bold tracking-tight">
                  Reckon & Reckon
                </span>
                <span className="block text-white/60 text-[11px] tracking-widest uppercase font-body">
                  Plumbing · Est. 1920s
                </span>
              </div>
            </div>
            <a
              href="tel:8774732566"
              className="hidden sm:flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-2 text-white text-sm font-semibold font-body hover:bg-white/20 transition"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              877-IRECKON
            </a>
          </nav>

          {/* Hero content */}
          <div className="max-w-3xl">
            <div className="anim-delay-1">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#D4862F]/20 border border-[#D4862F]/40 px-4 py-1.5 text-[#E8A856] text-xs font-bold uppercase tracking-widest font-body mb-6">
                <span className="w-2 h-2 rounded-full bg-[#D4862F] animate-pulse" />
                4th Generation · Since the 1920s
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-display font-bold text-white leading-[1.08] tracking-tight text-balance anim-delay-2">
              100 Years in LA.
              <br />
              <span className="text-[#E8A856]">Four Generations</span> of
              Doing It Right.
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-white/75 font-body max-w-xl leading-relaxed anim-delay-3">
              When the pipes burst at 2&nbsp;AM, you don&apos;t want a call center.
              You want Steve Reckon — the same family your neighbors have
              trusted since your grandparents moved to the Valley.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 anim-delay-4">
              <a
                href="tel:8774732566"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#D4862F] hover:bg-[#E8A856] text-white font-bold text-lg px-8 py-4 shadow-xl shadow-[#D4862F]/30 transition-all hover:scale-[1.03] active:scale-95 font-body"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                Call 877-IRECKON
              </a>
              <span className="text-white/50 text-sm font-body self-center">
                24/7 Emergency — No Extra Charge
              </span>
            </div>
          </div>

          {/* Trust stats row */}
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl anim-delay-4">
            {[
              { val: "100+", label: "Years in LA" },
              { val: "4.8★", label: "Yelp Rating" },
              { val: "148+", label: "Reviews" },
              { val: "24/7", label: "No Extra Charge" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl sm:text-3xl font-display font-bold text-white">{s.val}</div>
                <div className="text-xs text-white/50 font-body mt-1 uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ SERVICES ═══════════ */}
      <section className="relative bg-[#FFF8F0] py-20 sm:py-28 px-5">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-14">
            <span className="text-[#D4862F] text-xs font-bold uppercase tracking-[0.2em] font-body">
              What We Do
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-[#0F2549] text-balance">
              Every Pipe, Every Problem,{" "}
              <span className="text-[#D4862F]">Every Time</span>
            </h2>
            <p className="mt-4 text-[#4A5568] font-body max-w-xl mx-auto">
              From a dripping faucet to a full repipe — four generations of
              expertise means we&apos;ve already solved your problem a thousand times.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s) => (
              <div
                key={s.title}
                className="group relative rounded-2xl border border-[#0F2549]/8 bg-white p-7 shadow-sm hover:shadow-xl hover:border-[#D4862F]/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[#1A3A6B]/5 flex items-center justify-center text-2xl mb-5 group-hover:bg-[#D4862F]/10 transition-colors">
                  {s.icon}
                </div>
                <h3 className="text-lg font-display font-bold text-[#0F2549] mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-[#4A5568] font-body leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Service areas */}
          <div className="mt-16 rounded-2xl bg-[#0F2549]/[0.03] border border-[#0F2549]/8 p-8 text-center">
            <h3 className="text-lg font-display font-bold text-[#0F2549] mb-4">
              Serving Greater Los Angeles & the San Fernando Valley
            </h3>
            <div className="flex flex-wrap justify-center gap-2">
              {AREAS.map((a) => (
                <span
                  key={a}
                  className="rounded-full bg-white border border-[#1A3A6B]/10 px-3.5 py-1.5 text-xs font-body font-medium text-[#1A3A6B]"
                >
                  {a}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ TRUST / PROOF ═══════════ */}
      <section className="bg-white py-20 sm:py-28 px-5">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-14">
            <span className="text-[#D4862F] text-xs font-bold uppercase tracking-[0.2em] font-body">
              Why LA Trusts Us
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-[#0F2549] text-balance">
              Your Neighbors Already{" "}
              <span className="text-[#D4862F]">Know Our Name</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Legacy */}
            <div className="rounded-2xl bg-gradient-to-br from-[#0F2549] to-[#1A3A6B] p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="relative">
                <div className="text-5xl font-display font-bold text-[#E8A856]">4th</div>
                <div className="text-xl font-display font-bold mt-1">Generation</div>
                <p className="mt-4 text-white/70 font-body text-sm leading-relaxed">
                  Founded by Grandpa Joe in the 1920s. Today Steve and his son
                  Spencer carry on the family trade — same values, same street,
                  same commitment to doing it right.
                </p>
              </div>
            </div>

            {/* Reviews */}
            <div className="rounded-2xl border border-[#0F2549]/8 bg-[#FFF8F0] p-8">
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-display font-bold text-[#D4862F]">4.8</span>
                <span className="text-[#D4862F] text-xl">★★★★★</span>
              </div>
              <div className="mt-1 text-sm text-[#4A5568] font-body font-medium">
                148+ Yelp Reviews
              </div>
              <div className="mt-6 space-y-4">
                <blockquote className="text-sm text-[#0F2549] font-body italic leading-relaxed border-l-2 border-[#D4862F] pl-4">
                  &ldquo;Steve came out on a Sunday night. Fixed the leak in under an
                  hour. Didn&apos;t charge extra. That&apos;s how you earn a customer
                  for life.&rdquo;
                </blockquote>
                <blockquote className="text-sm text-[#0F2549] font-body italic leading-relaxed border-l-2 border-[#D4862F] pl-4">
                  &ldquo;Three generations of my family have used Reckon. My
                  grandma recommended them in 1978.&rdquo;
                </blockquote>
              </div>
            </div>

            {/* Guarantee */}
            <div className="rounded-2xl border-2 border-dashed border-[#D4862F]/40 bg-white p-8 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-[#D4862F]/10 flex items-center justify-center mb-5">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#D4862F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  <path d="M9 12l2 2 4-4"/>
                </svg>
              </div>
              <h3 className="text-xl font-display font-bold text-[#0F2549]">
                Our Guarantee
              </h3>
              <p className="mt-3 text-sm text-[#4A5568] font-body leading-relaxed">
                We don&apos;t leave until you&apos;re satisfied. Period. If something&apos;s
                not right, we come back and make it right — no questions, no
                charges.
              </p>
              <div className="mt-5 flex flex-wrap gap-2 justify-center">
                <span className="rounded-full bg-[#0F2549]/5 px-3 py-1 text-xs font-body font-medium text-[#0F2549]">
                  Licensed & Insured
                </span>
                <span className="rounded-full bg-[#0F2549]/5 px-3 py-1 text-xs font-body font-medium text-[#0F2549]">
                  Angie&apos;s List Super Service 7+ yrs
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ AI RECEPTIONIST ═══════════ */}
      <section className="relative bg-[#FFF8F0] py-20 sm:py-28 px-5 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230F2549' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="relative mx-auto max-w-4xl text-center">
          <span className="text-[#D4862F] text-xs font-bold uppercase tracking-[0.2em] font-body">
            New: AI Receptionist
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-[#0F2549] text-balance">
            Talk to Us Right Now —{" "}
            <span className="text-[#D4862F]">No Hold Music</span>
          </h2>
          <p className="mt-5 text-[#4A5568] font-body max-w-2xl mx-auto text-lg leading-relaxed">
            Our AI receptionist knows every service we offer, checks your area,
            and books your appointment on the spot. Available 24/7 — just like
            our emergency line.
          </p>

          <div className="mt-10 grid sm:grid-cols-3 gap-6 text-left max-w-3xl mx-auto">
            {[
              {
                step: "1",
                title: "Tap the mic",
                desc: "Click the floating button in the bottom corner to start a voice conversation.",
              },
              {
                step: "2",
                title: "Describe the issue",
                desc: "Leaking faucet? Burst pipe? Just tell us what's going on — in plain English.",
              },
              {
                step: "3",
                title: "Get booked",
                desc: "Our AI confirms your area, checks availability, and locks in your appointment.",
              },
            ].map((s) => (
              <div key={s.step} className="rounded-xl bg-white border border-[#0F2549]/8 p-6 shadow-sm">
                <div className="w-9 h-9 rounded-full bg-[#D4862F] flex items-center justify-center text-white text-sm font-bold font-body mb-4">
                  {s.step}
                </div>
                <h3 className="text-base font-display font-bold text-[#0F2549] mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-[#4A5568] font-body leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CTA / BOOKING ═══════════ */}
      <section className="aurora-bg grain-overlay relative py-20 sm:py-28 px-5 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white text-balance leading-tight">
            Pipe Trouble? <br />
            <span className="text-[#E8A856]">Call the Family LA Trusts.</span>
          </h2>
          <p className="mt-5 text-white/70 font-body text-lg max-w-xl mx-auto">
            Emergency or not — we pick up 24/7. No hold music, no call centers,
            no after-hours surcharges. Just a Reckon on the other end.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:8774732566"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#D4862F] hover:bg-[#E8A856] text-white font-bold text-lg px-10 py-5 shadow-xl shadow-black/20 transition-all hover:scale-[1.03] active:scale-95 font-body pulse-warm"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              Call 877-IRECKON Now
            </a>
          </div>
          <p className="mt-6 text-white/40 text-sm font-body">
            Or tap the mic button below to talk to our AI receptionist instantly.
          </p>
        </div>
      </section>

      {/* ═══════════ FOOTER ═══════════ */}
      <footer className="bg-[#0F2549] py-12 px-5">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <div className="font-display text-xl font-bold text-white">
                Reckon & Reckon Plumbing
              </div>
              <p className="text-white/40 text-sm font-body mt-1">
                4th-Generation Family Plumbing · Los Angeles, CA · Since the 1920s
              </p>
            </div>
            <div className="flex items-center gap-6">
              <a
                href="tel:8774732566"
                className="text-[#E8A856] font-body font-bold text-lg hover:text-white transition"
              >
                877-IRECKON
              </a>
              <span className="text-white/20">|</span>
              <span className="text-white/40 text-sm font-body">
                Van Nuys &middot; Burbank &middot; All of LA
              </span>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-white/10 text-center">
            <p className="text-white/30 text-xs font-body">
              &copy; {new Date().getFullYear()} Reckon & Reckon Plumbing. All rights reserved.
              Licensed, bonded & insured.
            </p>
          </div>
        </div>
      </footer>

      <VoiceWidget />
    </main>
  );
}
