import Link from "next/link";
import { COLLEGES, type College } from "~/data/colleges";

// ── Scoring helpers ───────────────────────────────────────────────────────────

function actToSat(act: number): number {
  if (act >= 36) return 1590;
  if (act >= 35) return 1560;
  if (act >= 34) return 1520;
  if (act >= 33) return 1490;
  if (act >= 32) return 1460;
  if (act >= 31) return 1430;
  if (act >= 30) return 1400;
  if (act >= 29) return 1370;
  if (act >= 28) return 1340;
  if (act >= 27) return 1310;
  if (act >= 26) return 1270;
  if (act >= 25) return 1230;
  if (act >= 24) return 1190;
  if (act >= 23) return 1150;
  if (act >= 22) return 1110;
  if (act >= 21) return 1070;
  if (act >= 20) return 1030;
  if (act >= 19) return 990;
  if (act >= 18) return 940;
  return 880;
}

function getGPAPoints(gpa: number): number {
  if (gpa >= 3.9) return 40;
  if (gpa >= 3.7) return 34;
  if (gpa >= 3.5) return 27;
  if (gpa >= 3.2) return 19;
  if (gpa >= 2.8) return 12;
  return 6;
}

function getTestPoints(type: string, score: number): number {
  if (type === "sat") {
    if (score >= 1450) return 35;
    if (score >= 1300) return 29;
    if (score >= 1150) return 22;
    if (score >= 1000) return 14;
    if (score >= 850) return 8;
    return 3;
  }
  if (type === "act") {
    if (score >= 33) return 35;
    if (score >= 29) return 29;
    if (score >= 25) return 22;
    if (score >= 21) return 14;
    if (score >= 17) return 8;
    return 3;
  }
  // "neither" — neutral mid-range points
  return 17;
}

function getECPoints(ecs: string[]): number {
  let total = 0;
  for (const ec of ecs) {
    const lower = ec.toLowerCase();
    if (
      lower.includes("president") ||
      lower.includes("founder") ||
      lower.includes("captain") ||
      lower.includes("national") ||
      lower.includes("international") ||
      lower.includes("lead")
    ) {
      total += 9;
    } else if (
      lower.includes("award") ||
      lower.includes("state") ||
      lower.includes("officer") ||
      lower.includes("vice") ||
      lower.includes("director") ||
      lower.includes("compete")
    ) {
      total += 7;
    } else {
      total += 5;
    }
  }
  return Math.min(total, 25);
}

function getSatEquiv(type: string, score: number): number {
  if (type === "sat") return score;
  if (type === "act") return actToSat(score);
  return 1060; // national average when no test score provided
}

function getMatchingColleges(gpa: number, satEquiv: number): College[] {
  const scored = COLLEGES.map((college) => {
    const gpaDiff = Math.abs(college.avgGPA - gpa);
    const satDiff = Math.abs(college.avgSAT - satEquiv);
    // lower fitScore = better match
    const fitScore = gpaDiff * 500 + satDiff;
    return { college, fitScore };
  });
  scored.sort((a, b) => a.fitScore - b.fitScore);
  return scored.slice(0, 10).map((s) => s.college);
}

// ── Static level content (descriptions never change) ─────────────────────────

const LEVELS = {
  "needs-work": {
    label: "Needs Some Work...",
    color: {
      bg: "bg-amber-50 dark:bg-amber-950/30",
      border: "border-amber-200 dark:border-amber-800",
      badge: "bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300",
      heading: "text-amber-800 dark:text-amber-300",
    },
    description:
      "Your current stats show some areas that could benefit from improvement before your college application is highly competitive. A lower GPA, test score, or limited extracurricular involvement can make it harder to stand out in admissions. The good news is there's still time to strengthen your profile — focus on raising your GPA, consider retaking the SAT or ACT, and look for leadership opportunities in your activities. Small, consistent gains can make a real difference.",
  },
  "doing-alright": {
    label: "Doing Alright!",
    color: {
      bg: "bg-blue-50 dark:bg-blue-950/30",
      border: "border-blue-200 dark:border-blue-800",
      badge: "bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300",
      heading: "text-blue-800 dark:text-blue-300",
    },
    description:
      "Your academic profile is solid and puts you in the average range for many four-year college applicants. You're genuinely competitive at a wide variety of schools, and with a little more effort in one or two areas, you could unlock access to more selective options. At this level, your essays, recommendations, and demonstrated passion become especially important — admissions officers look at the full picture, and your non-stat qualities can tip the scales.",
  },
  "doing-great": {
    label: "You're Doing Great!",
    color: {
      bg: "bg-green-50 dark:bg-green-950/30",
      border: "border-green-200 dark:border-green-800",
      badge: "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300",
      heading: "text-green-800 dark:text-green-300",
    },
    description:
      "Excellent work — your stats are above average and place you in a strong position across a wide range of competitive colleges. Your GPA, test score, and extracurricular involvement reflect consistent hard work and dedication. You're well-positioned to apply confidently to highly selective schools, and the colleges listed below represent strong fits where your profile genuinely competes. Keep maintaining this momentum through senior year and let your application reflect the standout student you already are.",
  },
} as const;

type LevelKey = keyof typeof LEVELS;

// ── Page ─────────────────────────────────────────────────────────────────────

export default async function ResultsPage({
  searchParams,
}: {
  searchParams: Promise<{
    gpa?: string;
    type?: string;
    score?: string;
    ec1?: string;
    ec2?: string;
    ec3?: string;
  }>;
}) {
  const params = await searchParams;

  const gpa = parseFloat(params.gpa ?? "0") || 0;
  const type = params.type ?? "neither";
  const score = parseFloat(params.score ?? "0") || 0;
  const ecs = [params.ec1 ?? "", params.ec2 ?? "", params.ec3 ?? ""].filter(Boolean);

  // Compute total score
  const totalScore = getGPAPoints(gpa) + getTestPoints(type, score) + getECPoints(ecs);

  // Determine level
  const levelKey: LevelKey =
    totalScore >= 73 ? "doing-great" : totalScore >= 42 ? "doing-alright" : "needs-work";

  const level = LEVELS[levelKey];
  const satEquiv = getSatEquiv(type, score);
  const colleges = getMatchingColleges(gpa, satEquiv);

  // Format test score label for display
  const testLabel =
    type === "sat"
      ? `SAT ${score}`
      : type === "act"
        ? `ACT ${score}`
        : "No test score";

  return (
    <main className="min-h-[calc(100vh-3.5rem)] bg-background py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="inline-block rounded-full bg-[#4c328a]/10 px-4 py-1.5 text-sm font-semibold text-[#4c328a] mb-3">
            Your Results
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            Here&apos;s How You Stack Up
          </h1>
        </div>

        {/* Submitted stats summary */}
        <div className="flex flex-wrap justify-center gap-2 mb-8 text-xs">
          <span className="rounded-full border border-border bg-card px-3 py-1 text-muted-foreground">
            GPA {gpa}
          </span>
          <span className="rounded-full border border-border bg-card px-3 py-1 text-muted-foreground">
            {testLabel}
          </span>
          {ecs.map((ec, i) => (
            <span
              key={i}
              className="rounded-full border border-border bg-card px-3 py-1 text-muted-foreground max-w-[220px] truncate"
            >
              {ec}
            </span>
          ))}
        </div>

        {/* Level card */}
        <div
          className={`rounded-2xl border p-6 mb-10 ${level.color.bg} ${level.color.border}`}
        >
          <div className="flex items-start gap-4">
            <div>
              <span
                className={`inline-block rounded-full px-3 py-0.5 text-xs font-semibold mb-2 ${level.color.badge}`}
              >
                Assessment
              </span>
              <h2
                className={`text-2xl font-extrabold tracking-tight mb-3 ${level.color.heading}`}
              >
                {level.label}
              </h2>
              <p className="text-sm leading-relaxed text-foreground/80">
                {level.description}
              </p>
            </div>
          </div>
        </div>

        {/* College matches */}
        <div className="mb-4">
          <h2 className="text-xl font-bold text-foreground mb-1">
            Your 10 Best-Fit Colleges
          </h2>
          <p className="text-sm text-muted-foreground">
            Matched based on your GPA and test score — ranked by closest fit.
          </p>
        </div>

        <div className="space-y-3">
          {colleges.map((college, i) => (
            <div
              key={college.id}
              className="flex items-center gap-4 rounded-2xl border border-border bg-card px-5 py-4"
            >
              {/* Rank */}
              <div className="shrink-0 w-7 text-center">
                <span className="text-sm font-bold text-muted-foreground">{i + 1}</span>
              </div>

              {/* Logo */}
              <img
                src={`https://www.google.com/s2/favicons?sz=32&domain=${college.domain}`}
                alt=""
                className="shrink-0 h-8 w-8 rounded-md"
              />

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-foreground text-sm leading-tight truncate">
                  {college.name}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {college.location} &middot; {college.type}
                </div>
              </div>

              {/* Stats */}
              <div className="hidden sm:flex items-center gap-4 shrink-0 text-right">
                <div>
                  <div className="text-xs text-muted-foreground">Avg GPA</div>
                  <div className="text-sm font-semibold text-foreground">
                    {college.avgGPA.toFixed(2)}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Avg SAT</div>
                  <div className="text-sm font-semibold text-foreground">
                    {college.avgSAT}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Acceptance</div>
                  <div className="text-sm font-semibold text-foreground">
                    {college.acceptanceRate}%
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/stats/calculator/input"
            className="rounded-xl border border-border bg-card px-8 py-3 text-sm font-semibold text-foreground text-center hover:bg-muted transition-colors"
          >
            ← Try Different Stats
          </Link>
          <Link
            href="/colleges/search"
            className="rounded-xl bg-[#4c328a] px-8 py-3 text-sm font-semibold text-white text-center hover:bg-[#3b2570] transition-colors"
          >
            Search All Colleges
          </Link>
        </div>
      </div>
    </main>
  );
}
