import Link from "next/link";

const FEATURES = [
  "Tuition & Total Cost of Attendance",
  "Location & Campus Environment",
  "Student Clubs & Organizations",
  "Campus Life & Culture",
  "Dorm Quality & Housing Options",
  "Academic Programs & Majors",
  "Student-to-Faculty Ratio",
  "Financial Aid & Scholarships Offered",
];

export default function MatchUpComparePage() {
  return (
    <main className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center bg-background px-4 py-16">
      <div className="max-w-xl w-full text-center">
        {/* Lock icon */}
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#4c328a]/10">
          <svg
            className="h-9 w-9 text-[#4c328a]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.6}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
            />
          </svg>
        </div>

        <div className="inline-block rounded-full bg-[#4c328a]/10 px-4 py-1.5 text-sm font-semibold text-[#4c328a] mb-4">
          Match Up
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-foreground mb-4">
          College Match Up
        </h1>

        <p className="text-muted-foreground leading-relaxed mb-8">
          This is where you get to compare multiple colleges side-by-side based on
          what matters most to you. Go beyond just rankings — see how schools stack
          up on the things that will actually shape your college experience, like{" "}
          <strong className="text-foreground">cost, location, clubs, campus life, dorms</strong>,
          and much more. Find the school that truly fits{" "}
          <strong className="text-foreground">you</strong>.
        </p>

        {/* Feature list */}
        <div className="rounded-2xl border border-border bg-card p-6 mb-8 text-left">
          <h2 className="text-sm font-bold text-foreground mb-4">What you can compare:</h2>
          <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {FEATURES.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#4c328a]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <span className="text-sm text-muted-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Premium notice */}
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-700 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-400 mb-6">
          <svg className="h-4 w-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z"
              clipRule="evenodd"
            />
          </svg>
          This feature must be purchased — see pricing for options.
        </div>

        <div className="mt-2">
          <Link
            href="/pricing"
            className="inline-block rounded-xl bg-[#4c328a] px-10 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#3b2570] transition-colors"
          >
            View Pricing Plans
          </Link>
        </div>
      </div>
    </main>
  );
}
