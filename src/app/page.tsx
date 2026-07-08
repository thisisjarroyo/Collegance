import Link from "next/link";
import { FloatingLogos } from "~/components/floating-logos";
import { HeroBackground } from "~/components/hero-background";
import { LogoSlideshow } from "~/components/logo-slideshow";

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
              Welcome to Collegance
            </h1>
            <p className="max-w-sm text-sm leading-relaxed text-white/55">
              Created to help students find what their college admission chances
              are, determined by their stats.
            </p>
            <p className="max-w-sm text-xs leading-relaxed text-white/40">
              Our AI analyzes your GPA, test scores, and activities against real admission data to give you accurate odds and personalized college matches.
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-start gap-3">
            <Link
              href="/get-started"
              className="flex items-center gap-2 rounded-lg bg-white px-7 py-3 text-sm font-semibold text-[#4c328a] transition-opacity hover:opacity-90"
            >
              Get Started <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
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

      <hr className="border-border" />

      {/* T20 + Recommendations */}
      <section id="content" className="mx-auto max-w-5xl px-8 py-16 flex flex-col gap-16">
        {/* T20 row */}
        <div className="flex items-center gap-12">
          <div className="flex flex-col gap-2 min-w-0 flex-1">
            <h2 className="text-xl font-bold tracking-tight">
              Figure out your chances at T20 Schools
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              See your admission chances at these schools based on your stats!
            </p>
          </div>
          <div className="w-96 shrink-0">
            <FloatingLogos />
          </div>
        </div>

        {/* Recommendations row */}
        <div className="flex items-center gap-12">
          <div className="flex flex-col gap-2 min-w-0 flex-1">
            <h2 className="text-xl font-bold tracking-tight">
              See what colleges are recommended to you!
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              See what colleges are given to you based on your current stats.
            </p>
          </div>
          <div className="w-96 shrink-0">
            <LogoSlideshow />
          </div>
        </div>
      </section>

      <hr className="border-border" />

      {/* Why Collegance */}
      <section className="mx-auto max-w-5xl px-8 py-16">
        <h2 className="text-xl font-bold tracking-tight">Why Collegance?</h2>
        <p className="mt-1 mb-10 text-sm text-muted-foreground">Here&apos;s why:</p>
        <div className="flex flex-col gap-4">
          <div className="rounded-lg border border-border p-6">
            <h3 className="mb-2 text-sm font-semibold">Best Fit Colleges</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Collegance analyzes your GPA, test scores, and extracurriculars to surface colleges where your profile is a strong match.
            </p>
          </div>
          <div className="rounded-lg border border-border p-6">
            <h3 className="mb-2 text-sm font-semibold">Compare Colleges</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Side-by-side breakdowns of acceptance rates, aid packages, campus culture, and outcomes — so you can weigh what actually matters.
            </p>
          </div>
          <div className="rounded-lg border border-border p-6">
            <h3 className="mb-2 text-sm font-semibold">Stand Out</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Get targeted advice on how to strengthen your application and differentiate yourself to the colleges you have your eye on.
            </p>
          </div>
        </div>
      </section>

      <hr className="border-border" />

      {/* Footer */}
      <footer className="mx-auto max-w-5xl px-8 py-12">
        <div className="grid grid-cols-4 gap-8">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Colleges</p>
            <ul className="flex flex-col gap-2">
              {["Search", "Find My College", "College Matchup", "Quiz"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm text-foreground/70 hover:text-foreground transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Match Up</p>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="#" className="text-sm text-foreground/70 hover:text-foreground transition-colors">Compare Colleges</Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Scholarships</p>
            <ul className="flex flex-col gap-2">
              {["Essay", "No Essay"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm text-foreground/70 hover:text-foreground transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Stats</p>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="#" className="text-sm text-foreground/70 hover:text-foreground transition-colors">Stats Calculator</Link>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </main>
  );
}
