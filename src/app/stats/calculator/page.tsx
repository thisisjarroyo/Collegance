import Link from "next/link";

export default function StatsCalculatorPage() {
  return (
    <main className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center bg-background px-4 py-16">
      <div className="max-w-2xl w-full text-center">
        <div className="inline-block rounded-full bg-[#4c328a]/10 px-4 py-1.5 text-sm font-semibold text-[#4c328a] mb-6">
          Stats Calculator
        </div>

        <h1 className="text-4xl font-extrabold tracking-tight text-foreground mb-5">
          Welcome to the Stats Calculator!
        </h1>

        <p className="text-lg text-muted-foreground leading-relaxed mb-4">
          Wondering how your academic profile stacks up? Simply enter your{" "}
          <strong className="text-foreground">GPA</strong>, your{" "}
          <strong className="text-foreground">SAT or ACT score</strong>, and your top{" "}
          <strong className="text-foreground">3 extracurricular activities</strong> — then our AI
          analyzes your full profile to tell you exactly where you stand.
        </p>

        <p className="text-muted-foreground leading-relaxed mb-12">
          You&apos;ll get a clear breakdown of how strong your stats are, along with a personalized
          list of <strong className="text-foreground">10 colleges</strong> that fit your profile the
          best. No guesswork — just real, data-driven results.
        </p>

        <div className="grid grid-cols-3 gap-4 mb-12">
          {[
            {
              title: "GPA",
              desc: "Your weighted or unweighted grade point average",
            },
            {
              title: "SAT / ACT",
              desc: "Your most recent standardized test score",
            },
            {
              title: "3 Activities",
              desc: "Your most impactful extracurricular activities",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#4c328a]/20 bg-[#4c328a]/5 p-5"
            >
              <div className="text-base font-bold text-foreground mb-1.5">{item.title}</div>
              <div className="text-xs text-muted-foreground leading-relaxed">{item.desc}</div>
            </div>
          ))}
        </div>

        <Link
          href="/stats/calculator/input"
          className="inline-block rounded-xl bg-[#4c328a] px-14 py-4 text-base font-semibold text-white shadow-md hover:bg-[#3b2570] transition-colors"
        >
          Continue
        </Link>
      </div>
    </main>
  );
}
