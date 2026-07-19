import Link from "next/link";
import { FloatingLogos } from "~/components/floating-logos";
import { HeroBackground } from "~/components/hero-background";
import { LogoSlideshow } from "~/components/logo-slideshow";

function AnimatedQuestionMark() {
  return (
    <div className="flex items-center justify-center h-72 w-72 rounded-full bg-[#4c328a]/8 border border-[#4c328a]/15">
      <div className="qmark-float">
        <svg viewBox="0 0 80 110" width="150" height="190" aria-hidden="true">
          <path
            className="draw-qmark"
            d="M 20 32
               C 20 10, 60 10, 60 32
               C 60 48, 42 52, 40 68
               L 40 78"
            fill="none"
            stroke="#4c328a"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle className="dot-pop" cx="40" cy="96" r="5.5" fill="#4c328a" />
        </svg>
      </div>
    </div>
  );
}

function CollegeMatchupPreview() {
  return (
    <div className="flex items-end justify-center gap-12 h-64">
      <div className="flex flex-col items-center gap-3">
        <div className="h-28 w-28 rounded-full overflow-hidden border-2 border-border shadow-md">
          <img src="https://www.google.com/s2/favicons?domain=stanford.edu&sz=128" alt="Stanford" className="h-full w-full object-cover" />
        </div>
        <span className="text-sm text-muted-foreground font-medium">Stanford</span>
      </div>
      <div className="flex flex-col items-center gap-3">
        <div className="relative">
          <div className="h-40 w-40 rounded-full overflow-hidden border-2 border-green-400 shadow-xl">
            <img src="https://www.google.com/s2/favicons?domain=harvard.edu&sz=128" alt="Harvard" className="h-full w-full object-cover" />
          </div>
          <div className="absolute -top-1 -right-1 h-10 w-10 rounded-full bg-green-400 flex items-center justify-center shadow-md">
            <svg width="18" height="18" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M2 7l4 4 6-7" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
        <span className="text-sm font-semibold">Harvard</span>
      </div>
    </div>
  );
}

function StatsCalculatorPreview() {
  return (
    <div className="w-full max-w-sm rounded-xl border border-border bg-card p-6 flex flex-col gap-5 shadow-sm">
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">GPA</span>
        <div className="flex items-center gap-3">
          <div className="flex-1 rounded-md border border-border bg-muted px-3 py-2 text-sm font-mono">3.9</div>
          <span className="text-xs text-muted-foreground">/ 4.0</span>
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">SAT Score</span>
        <div className="rounded-md border border-border bg-muted px-3 py-2 text-sm font-mono">1480</div>
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Result</span>
        <div className="rounded-lg bg-green-50 border border-green-200 px-4 py-3 flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-green-400 flex items-center justify-center shrink-0">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M2 7l4 4 6-7" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="text-sm font-semibold text-green-700">You&apos;re Doing Great!</span>
        </div>
      </div>
    </div>
  );
}

function ScholarshipPreview() {
  const scholarships = [
    { name: "Gates Scholarship", amount: "$40,000", tag: "Essay Required", tagColor: "bg-blue-100 text-blue-700" },
    { name: "Niche $25k Scholarship", amount: "$25,000", tag: "No Essay", tagColor: "bg-green-100 text-green-700" },
    { name: "Coca-Cola Scholars", amount: "$20,000", tag: "Essay Required", tagColor: "bg-blue-100 text-blue-700" },
  ];
  return (
    <div className="w-full max-w-sm flex flex-col gap-3">
      {scholarships.map((s) => (
        <div key={s.name} className="rounded-lg border border-border bg-card p-4 flex items-center justify-between shadow-sm">
          <div className="flex flex-col gap-1">
            <span className="text-sm font-semibold">{s.name}</span>
            <span className={`inline-flex w-fit rounded-full px-2 py-0.5 text-xs font-medium ${s.tagColor}`}>{s.tag}</span>
          </div>
          <span className="text-sm font-bold text-[#4c328a] shrink-0 ml-4">{s.amount}</span>
        </div>
      ))}
    </div>
  );
}

function CollegeSearchPreview() {
  const colleges = [
    { name: "Massachusetts Institute of Technology", location: "Cambridge, MA", rank: 1, domain: "mit.edu" },
    { name: "Harvard University", location: "Cambridge, MA", rank: 2, domain: "harvard.edu" },
    { name: "Stanford University", location: "Stanford, CA", rank: 3, domain: "stanford.edu" },
  ];
  return (
    <div className="w-full max-w-sm flex flex-col gap-3">
      <div className="flex items-center gap-2 rounded-lg border border-border bg-muted px-3 py-2.5">
        <svg width="14" height="14" viewBox="0 0 20 20" fill="none" className="text-muted-foreground shrink-0" aria-hidden="true">
          <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="2" />
          <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span className="text-sm text-muted-foreground">Search 500+ colleges...</span>
      </div>
      {colleges.map((c) => (
        <div key={c.name} className="rounded-lg border border-border bg-card p-3 flex items-center gap-3 shadow-sm">
          <div className="h-10 w-10 rounded-full overflow-hidden border border-border shrink-0">
            <img src={`https://www.google.com/s2/favicons?domain=${c.domain}&sz=128`} alt={c.name} className="h-full w-full object-cover" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate">{c.name}</p>
            <p className="text-xs text-muted-foreground">{c.location}</p>
          </div>
          <span className="text-xs font-bold text-[#4c328a] shrink-0">#{c.rank}</span>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="hero-section relative flex min-h-[calc(100vh-3.5rem)] items-center overflow-hidden">
        <HeroBackground />
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between gap-16 px-8 py-20">
          <div className="flex flex-col gap-4">
            <h1 className="text-balance text-5xl font-bold tracking-tight text-white">
              Your College Journey Starts Here
            </h1>
            <p className="max-w-sm text-sm leading-relaxed text-white/55">
              Built for high schoolers and transfer students — find your best-fit colleges, understand your admission chances, and make the decision that's right for you.
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-start gap-3">
            <Link
              href="/signup"
              className="flex items-center gap-2 rounded-lg bg-white px-7 py-3 text-sm font-semibold text-[#4c328a] transition-opacity hover:opacity-90"
            >
              Get Started <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <a
          href="#content"
          aria-label="Scroll down"
          className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-white/40 transition-colors hover:text-white/70"
        >
          <span className="text-xs tracking-wide">Find out more!</span>
          <svg className="scroll-bounce" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 14L2 6h16l-8 8z" />
          </svg>
        </a>
      </section>

      {/* AI description section */}
      <section className="mx-auto max-w-2xl px-8 py-16 flex flex-col items-center text-center gap-4">
        <span className="text-5xl" role="img" aria-label="graduation cap">🎓</span>
        <p className="text-base text-muted-foreground leading-relaxed">
          Whether you&apos;re a high schooler applying for the first time or a transfer student looking for your next step — Collegance uses your GPA, test scores, and background to give you accurate odds and personalized college matches.
        </p>
      </section>

      <hr className="border-border" />

      {/* Feature sections */}
      <section id="content" className="mx-auto max-w-6xl px-8 py-24 flex flex-col gap-28">

        {/* Row 1 — T20 chances: text left, visual right */}
        <div className="flex items-center gap-16">
          <div className="flex flex-col gap-3 min-w-0 flex-1">
            <h2 className="text-3xl font-bold tracking-tight">
              Figure out your chances at T20 Schools
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              See your admission chances at the top 20 universities based on your stats — whether you&apos;re applying fresh out of high school or transferring from another institution.
            </p>
            <Link href="/colleges/search" className="mt-2 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#4c328a] hover:underline">
              Browse colleges <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="w-[28rem] shrink-0">
            <FloatingLogos />
          </div>
        </div>

        {/* Row 2 — Recommendations: visual left, text right */}
        <div className="flex flex-row-reverse items-center gap-16">
          <div className="flex flex-col gap-3 min-w-0 flex-1">
            <h2 className="text-3xl font-bold tracking-tight">
              Get colleges recommended for your profile
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              Get a personalized list of colleges that fit who you are — high schooler or transfer. Updated as your stats and preferences evolve.
            </p>
            <Link href="/colleges/search" className="mt-2 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#4c328a] hover:underline">
              Find your match <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="w-[28rem] shrink-0">
            <LogoSlideshow />
          </div>
        </div>

        {/* Row 3 — AI advice: text left, visual right */}
        <div className="flex items-center gap-16">
          <div className="flex flex-col gap-3 min-w-0 flex-1">
            <h2 className="text-3xl font-bold tracking-tight">
              Ask AI questions about college
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              Questions about first-year admissions, transfer requirements, or how to strengthen your application? Our AI gives personalized answers — covering GPA tips, extracurriculars, transfer credits, essay guidance, and more.
            </p>
            <Link href="/ai/advice" className="mt-2 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#4c328a] hover:underline">
              Ask the AI <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="w-[28rem] shrink-0 flex justify-center">
            <AnimatedQuestionMark />
          </div>
        </div>

        {/* Row 4 — Matchup: visual left, text right */}
        <div className="flex flex-row-reverse items-center gap-16">
          <div className="flex flex-col gap-3 min-w-0 flex-1">
            <h2 className="text-3xl font-bold tracking-tight">
              Put colleges of your choice in a match up to find the right one!
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              Input any two colleges and compare them side by side — acceptance rates, tuition costs, average stats, campus culture, and outcomes. Find the college that truly fits you best.
            </p>
            <Link href="/matchup/compare" className="mt-2 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#4c328a] hover:underline">
              Start a matchup <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="w-[28rem] shrink-0">
            <CollegeMatchupPreview />
          </div>
        </div>

        {/* Row 5 — Stats Calculator: text left, visual right */}
        <div className="flex items-center gap-16">
          <div className="flex flex-col gap-3 min-w-0 flex-1">
            <h2 className="text-3xl font-bold tracking-tight">
              Find out how competitive you really are
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              Enter your GPA, SAT or ACT score, and background — high school senior or transfer student. Our stats calculator scores your profile and shows the colleges you match best, all in seconds.
            </p>
            <Link href="/stats/calculator" className="mt-2 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#4c328a] hover:underline">
              Calculate your stats <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="w-[28rem] shrink-0 flex justify-center">
            <StatsCalculatorPreview />
          </div>
        </div>

        {/* Row 6 — Scholarships: visual left, text right */}
        <div className="flex flex-row-reverse items-center gap-16">
          <div className="flex flex-col gap-3 min-w-0 flex-1">
            <h2 className="text-3xl font-bold tracking-tight">
              Discover scholarships you can apply for today
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              Browse essay and no-essay scholarships open to high school seniors and transfer students alike. We track deadlines so you never miss a chance to fund your education.
            </p>
            <div className="mt-2 flex gap-4">
              <Link href="/scholarships/essay" className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#4c328a] hover:underline">
                Essay scholarships <span aria-hidden="true">→</span>
              </Link>
              <Link href="/scholarships/no-essay" className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#4c328a] hover:underline">
                No-essay scholarships <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <div className="w-[28rem] shrink-0 flex justify-center">
            <ScholarshipPreview />
          </div>
        </div>

        {/* Row 7 — College Search: text left, visual right */}
        <div className="flex items-center gap-16">
          <div className="flex flex-col gap-3 min-w-0 flex-1">
            <h2 className="text-3xl font-bold tracking-tight">
              Search through 500+ colleges at once
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              Filter by state, tuition, GPA, major, SAT, and ACT score. Find every college that fits your criteria and see your chances — all from one place.
            </p>
            <Link href="/colleges/search" className="mt-2 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#4c328a] hover:underline">
              Search colleges <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="w-[28rem] shrink-0 flex justify-center">
            <CollegeSearchPreview />
          </div>
        </div>

      </section>

      <hr className="border-border" />

      {/* Why Collegance */}
      <section className="mx-auto max-w-5xl px-8 py-16">
        <h2 className="text-xl font-bold tracking-tight">Why Collegance?</h2>
        <p className="mt-1 mb-10 text-sm text-muted-foreground">Built for both high schoolers and transfer students.</p>
        <div className="flex flex-col gap-4">
          <div className="rounded-lg border border-border p-6">
            <h3 className="mb-2 text-sm font-semibold">Built for Your Path</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Whether you&apos;re a high school senior or a transfer student, Collegance analyzes your unique profile — GPA, test scores, extracurriculars, and transfer history — to surface colleges where you&apos;re a strong match.
            </p>
          </div>
          <div className="rounded-lg border border-border p-6">
            <h3 className="mb-2 text-sm font-semibold">Compare What Matters</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Side-by-side breakdowns of acceptance rates, transfer rates, aid packages, campus culture, and outcomes — so you can weigh what actually matters for your next step.
            </p>
          </div>
          <div className="rounded-lg border border-border p-6">
            <h3 className="mb-2 text-sm font-semibold">Stand Out and Get In</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Get targeted advice on how to strengthen your application — whether it&apos;s your first college application or a transfer app — and differentiate yourself to the schools you have your eye on.
            </p>
          </div>
        </div>
      </section>

      <hr className="border-border" />

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-8 py-20 flex flex-col items-center text-center gap-4">
        <h2 className="text-3xl font-bold tracking-tight">Start your journey today</h2>
        <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
          Join high schoolers and transfer students already making smarter college decisions with Collegance.
        </p>
        <Link
          href="/signup"
          className="mt-2 inline-flex items-center gap-2 rounded-lg bg-[#4c328a] px-8 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          Let&apos;s Start <span aria-hidden="true">→</span>
        </Link>
      </section>

      <hr className="border-border" />

      {/* Footer */}
      <footer className="mx-auto max-w-5xl px-8 py-12">
        <div className="grid grid-cols-4 gap-8">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Colleges</p>
            <ul className="flex flex-col gap-2">
              <li><Link href="/colleges/search" className="text-sm text-foreground/70 hover:text-foreground transition-colors">Search</Link></li>
              <li><Link href="/colleges/my-chances" className="text-sm text-foreground/70 hover:text-foreground transition-colors">My Chances</Link></li>
              <li><Link href="/matchup/compare" className="text-sm text-foreground/70 hover:text-foreground transition-colors">College Matchup</Link></li>
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Stats</p>
            <ul className="flex flex-col gap-2">
              <li><Link href="/stats/calculator" className="text-sm text-foreground/70 hover:text-foreground transition-colors">Stats Calculator</Link></li>
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Scholarships</p>
            <ul className="flex flex-col gap-2">
              <li><Link href="/scholarships/essay" className="text-sm text-foreground/70 hover:text-foreground transition-colors">Essay</Link></li>
              <li><Link href="/scholarships/no-essay" className="text-sm text-foreground/70 hover:text-foreground transition-colors">No Essay</Link></li>
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">AI</p>
            <ul className="flex flex-col gap-2">
              <li><Link href="/ai/advice" className="text-sm text-foreground/70 hover:text-foreground transition-colors">Ask AI for Advice</Link></li>
            </ul>
          </div>
        </div>
      </footer>
    </main>
  );
}
