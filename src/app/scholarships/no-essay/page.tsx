"use client";

interface Scholarship {
  name: string;
  url: string;
  amount: string;
  deadline: string;
  deadlineDisplay: string;
  otherRequirements: string[];
}

const NO_ESSAY_SCHOLARSHIPS: Scholarship[] = [
  {
    name: "Niche $2,000 No Essay Scholarship",
    url: "https://www.niche.com/colleges/scholarships/no-essay/",
    amount: "$2,000",
    deadline: "2026-07-11",
    deadlineDisplay: "July 11, 2026",
    otherRequirements: [],
  },
  {
    name: "Bold.org Monthly No Essay Scholarship",
    url: "https://bold.org/scholarships/",
    amount: "$1,000",
    deadline: "2026-07-12",
    deadlineDisplay: "July 12, 2026",
    otherRequirements: [],
  },
  {
    name: "ScholarshipOwl No Essay Scholarship",
    url: "https://scholarshipowl.com/",
    amount: "$1,000",
    deadline: "2026-07-15",
    deadlineDisplay: "July 15, 2026",
    otherRequirements: [],
  },
  {
    name: "Cappex Easy Money Scholarship",
    url: "https://www.cappex.com/scholarship/",
    amount: "$1,000",
    deadline: "2026-08-01",
    deadlineDisplay: "August 1, 2026",
    otherRequirements: ["GPA (Any)"],
  },
  {
    name: "College JumpStart Scholarship",
    url: "https://www.jumpstart-scholarship.net/",
    amount: "$1,000",
    deadline: "2026-08-15",
    deadlineDisplay: "August 15, 2026",
    otherRequirements: [],
  },
  {
    name: "Unigo $10K Scholarship",
    url: "https://www.unigo.com/scholarships/our-scholarships/unigo-10k-scholarship",
    amount: "$10,000",
    deadline: "2026-09-01",
    deadlineDisplay: "September 1, 2026",
    otherRequirements: [],
  },
  {
    name: "Sallie Mae Scholarship",
    url: "https://www.salliemae.com/landing/scholarship-search/",
    amount: "$2,000",
    deadline: "2026-09-15",
    deadlineDisplay: "September 15, 2026",
    otherRequirements: [],
  },
  {
    name: "RaiseMe Micro-Scholarships",
    url: "https://www.raise.me/",
    amount: "Up to $24,000",
    deadline: "2026-10-15",
    deadlineDisplay: "October 15, 2026",
    otherRequirements: ["GPA", "Extracurricular Activities", "Community Service"],
  },
  {
    name: "Target Circle Scholarship",
    url: "https://corporate.target.com/corporate-responsibility/education/scholarships",
    amount: "$5,000",
    deadline: "2026-10-31",
    deadlineDisplay: "October 31, 2026",
    otherRequirements: ["Financial Need", "Community Involvement"],
  },
  {
    name: "Best Buy Scholarship Program",
    url: "https://corporate.bestbuy.com/best-buy-scholar-athletes/",
    amount: "$3,000",
    deadline: "2026-11-01",
    deadlineDisplay: "November 1, 2026",
    otherRequirements: ["GPA (2.5+)", "Community Involvement"],
  },
  {
    name: "Going Merry Platform Scholarship",
    url: "https://www.goingmerry.com/scholarships/",
    amount: "$500",
    deadline: "2026-11-15",
    deadlineDisplay: "November 15, 2026",
    otherRequirements: ["GPA (2.5+)"],
  },
  {
    name: "College Greenlight No Essay Scholarship",
    url: "https://www.collegegreenlight.com/scholarships/",
    amount: "$1,500",
    deadline: "2026-12-01",
    deadlineDisplay: "December 1, 2026",
    otherRequirements: [],
  },
];

function getDaysUntil(isoDate: string): number {
  const deadline = new Date(isoDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  deadline.setHours(0, 0, 0, 0);
  return Math.ceil((deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

function ScholarshipCard({ s }: { s: Scholarship }) {
  const days = getDaysUntil(s.deadline);
  const endingSoon = days >= 0 && days <= 7;

  return (
    <div className="rounded-2xl border border-border bg-card p-5 flex flex-col gap-3">
      {/* Name + Amount */}
      <div className="flex items-start justify-between gap-3">
        <a
          href={s.url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-foreground text-base leading-snug hover:text-[#4c328a] hover:underline transition-colors"
        >
          {s.name}
        </a>
        <span className="shrink-0 text-lg font-extrabold text-[#4c328a]">{s.amount}</span>
      </div>

      {/* No Essay badge */}
      <div>
        <span className="inline-block rounded-full bg-green-100 px-3 py-0.5 text-xs font-semibold text-green-700 dark:bg-green-950/40 dark:text-green-400">
          No Essay Required
        </span>
      </div>

      {/* Other requirements */}
      {s.otherRequirements.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-muted-foreground mb-1.5">
            Other Information Needed
          </p>
          <div className="flex flex-wrap gap-1.5">
            {s.otherRequirements.map((req) => (
              <span
                key={req}
                className="rounded-full border border-border bg-background px-2.5 py-0.5 text-xs text-muted-foreground"
              >
                {req}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Deadline */}
      <div className="flex items-center flex-wrap gap-2 pt-3 border-t border-border">
        <span className="text-xs text-muted-foreground">Deadline:</span>
        <span className="text-xs font-semibold text-foreground">{s.deadlineDisplay}</span>
        {endingSoon && (
          <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-bold text-red-700 dark:bg-red-950/40 dark:text-red-400">
            Ends in {days} {days === 1 ? "Day" : "Days"}
          </span>
        )}
      </div>
    </div>
  );
}

export default function NoEssayScholarshipsPage() {
  return (
    <main className="min-h-[calc(100vh-3.5rem)] bg-background py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <div className="inline-block rounded-full bg-[#4c328a]/10 px-4 py-1.5 text-sm font-semibold text-[#4c328a] mb-4">
            Scholarships
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground mb-2">
            No Essay Scholarships
          </h1>
          <p className="text-muted-foreground text-sm">
            These scholarships require no written essay — just a profile or simple application.
            All listed deadlines have not yet passed.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {NO_ESSAY_SCHOLARSHIPS.map((s) => (
            <ScholarshipCard key={s.name} s={s} />
          ))}
        </div>
      </div>
    </main>
  );
}
