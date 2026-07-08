"use client";

interface Scholarship {
  name: string;
  url: string;
  amount: string;
  deadline: string;
  deadlineDisplay: string;
  otherRequirements: string[];
}

const ESSAY_SCHOLARSHIPS: Scholarship[] = [
  {
    name: "Generation Google Scholarship",
    url: "https://buildyourfuture.withgoogle.com/scholarships/google-scholarship",
    amount: "$10,000",
    deadline: "2026-07-10",
    deadlineDisplay: "July 10, 2026",
    otherRequirements: ["GPA (3.0+)", "Computer Science or STEM Field", "Leadership Experience"],
  },
  {
    name: "Hispanic Scholarship Fund General Scholarship",
    url: "https://www.hsf.net/scholarship",
    amount: "Up to $5,000",
    deadline: "2026-07-13",
    deadlineDisplay: "July 13, 2026",
    otherRequirements: ["GPA (3.0+)", "Hispanic/Latinx Heritage", "Financial Need"],
  },
  {
    name: "UNCF Scholarship Program",
    url: "https://uncf.org/scholarships",
    amount: "$5,000",
    deadline: "2026-07-14",
    deadlineDisplay: "July 14, 2026",
    otherRequirements: ["GPA (2.5+)", "Financial Need", "HBCU Enrollment"],
  },
  {
    name: "Dell Scholars Program",
    url: "https://www.dellscholars.org/scholarship/",
    amount: "$20,000",
    deadline: "2026-07-31",
    deadlineDisplay: "July 31, 2026",
    otherRequirements: ["GPA (2.4+)", "Financial Need", "First-Generation College Student"],
  },
  {
    name: "Burger King Scholars Program",
    url: "https://www.bkmclamorefoundation.org/scholarships/",
    amount: "Up to $50,000",
    deadline: "2026-08-01",
    deadlineDisplay: "August 1, 2026",
    otherRequirements: ["GPA (2.5+)", "Community Service", "Work Experience"],
  },
  {
    name: "Horatio Alger Scholarship",
    url: "https://scholars.horatioalger.org/",
    amount: "$25,000",
    deadline: "2026-08-15",
    deadlineDisplay: "August 15, 2026",
    otherRequirements: ["GPA (2.0+)", "Financial Need", "Community Involvement", "Demonstrated Perseverance"],
  },
  {
    name: "Ron Brown Scholar Program",
    url: "https://www.ronbrown.org/section/apply/program-description",
    amount: "$40,000",
    deadline: "2026-08-31",
    deadlineDisplay: "August 31, 2026",
    otherRequirements: ["GPA", "African American Student", "Community Service", "Leadership Experience"],
  },
  {
    name: "Asian & Pacific Islander American Scholarship Fund",
    url: "https://www.apiasf.org/scholarship_apiasf.html",
    amount: "Up to $20,000",
    deadline: "2026-09-01",
    deadlineDisplay: "September 1, 2026",
    otherRequirements: ["GPA (3.0+)", "APIA Heritage", "Financial Need", "Community Involvement"],
  },
  {
    name: "Gates Scholarship",
    url: "https://www.thegatesscholarship.org/scholarship",
    amount: "Up to $60,000+",
    deadline: "2026-09-15",
    deadlineDisplay: "September 15, 2026",
    otherRequirements: ["GPA (3.3+)", "Pell Grant Eligibility", "Minority Student", "Leadership Potential"],
  },
  {
    name: "Jack Kent Cooke Foundation College Scholarship",
    url: "https://www.jkcf.org/our-scholarships/college-scholarship-program/",
    amount: "Up to $55,000 / Year",
    deadline: "2026-09-25",
    deadlineDisplay: "September 25, 2026",
    otherRequirements: ["GPA (3.5+)", "Test Scores", "Financial Need", "High Academic Achievement"],
  },
  {
    name: "QuestBridge National College Match",
    url: "https://www.questbridge.org/for-students/ncm",
    amount: "Full 4-Year Scholarship",
    deadline: "2026-09-26",
    deadlineDisplay: "September 26, 2026",
    otherRequirements: ["GPA", "Test Scores", "Financial Need (Family Income < $65K/yr)"],
  },
  {
    name: "Coca-Cola Scholars Foundation Scholarship",
    url: "https://www.coca-colascholarsfoundation.org/apply/",
    amount: "$20,000",
    deadline: "2026-10-01",
    deadlineDisplay: "October 1, 2026",
    otherRequirements: ["GPA (3.0+)", "Community Service Record", "Leadership"],
  },
  {
    name: "Elks National Foundation Most Valuable Student",
    url: "https://www.elks.org/scholars/scholarships/mvs.cfm",
    amount: "Up to $50,000",
    deadline: "2026-10-31",
    deadlineDisplay: "October 31, 2026",
    otherRequirements: ["GPA (3.0+)", "Community Service", "Leadership", "U.S. Citizenship"],
  },
  {
    name: "Regeneron Science Talent Search",
    url: "https://www.societyforscience.org/regeneron-sts/",
    amount: "Up to $250,000",
    deadline: "2026-11-12",
    deadlineDisplay: "November 12, 2026",
    otherRequirements: ["GPA", "Original Research Project", "Science / Math Focus"],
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

      {/* Essay badge */}
      <div>
        <span className="inline-block rounded-full bg-[#4c328a]/10 px-3 py-0.5 text-xs font-semibold text-[#4c328a]">
          Requires Essay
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

export default function EssayScholarshipsPage() {
  return (
    <main className="min-h-[calc(100vh-3.5rem)] bg-background py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <div className="inline-block rounded-full bg-[#4c328a]/10 px-4 py-1.5 text-sm font-semibold text-[#4c328a] mb-4">
            Scholarships
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground mb-2">
            Essay Scholarships
          </h1>
          <p className="text-muted-foreground text-sm">
            Scholarships below require a written essay and may have additional requirements.
            All listed deadlines have not yet passed.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {ESSAY_SCHOLARSHIPS.map((s) => (
            <ScholarshipCard key={s.name} s={s} />
          ))}
        </div>
      </div>
    </main>
  );
}
