import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "~/lib/supabase/server";

const features = [
  {
    title: "College Matchups",
    description:
      "Compare two colleges head-to-head across tuition, acceptance rate, campus life, and more to find which school is the better fit for you.",
    href: "/matchup/compare",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-6 w-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
      </svg>
    ),
  },
  {
    title: "Make Your College Ranking!",
    description:
      "Choose the subjects and factors that matter most to you, and our AI will generate a personalized college list that fits you best.",
    href: "/colleges/search",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-6 w-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
      </svg>
    ),
  },
  {
    title: "Scholarships",
    description:
      "Find essay and no-essay scholarships matched to your profile, GPA, and interests — and never miss a deadline again.",
    href: "/scholarships/essay",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-6 w-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 3.741-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
      </svg>
    ),
  },
  {
    title: "Community Colleges",
    description:
      "Discover community college transfer pathways that can save you thousands while keeping your four-year university dream on track.",
    href: "/colleges/find",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-6 w-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Z" />
      </svg>
    ),
  },
  {
    title: "AI Advice",
    description:
      "Get personalized, data-backed college planning advice from our AI — from building your list to writing your personal statement.",
    href: "/ai/advice",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-6 w-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
      </svg>
    ),
  },
];

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Upsert profile on first visit so the row exists for future updates
  const { data: profile, error: profileError } = await supabase
    .from("user_profiles")
    .upsert({ id: user.id }, { onConflict: "id" })
    .select("display_name, onboarding_completed, student_type, college_goal, gpa, sat_score, act_score, extracurriculars")
    .single();

  if (profileError) throw new Error(profileError.message);

  if (!profile?.onboarding_completed) {
    redirect("/onboarding");
  }

  const displayName =
    profile?.display_name ?? user.email?.split("@")[0] ?? "there";

  const studentTypeLabel =
    profile?.student_type === "high_school"
      ? "High School"
      : profile?.student_type === "community_college"
      ? "Community College"
      : "—";

  const collegeGoalLabel =
    profile?.college_goal === "4_year"
      ? "4-Year University"
      : profile?.college_goal === "community_college"
      ? "Community College"
      : null;

  const testScoreLabel = profile?.sat_score
    ? `SAT ${profile.sat_score}`
    : profile?.act_score
    ? `ACT ${profile.act_score}`
    : "Not provided";

  const activities = (profile?.extracurriculars as { name: string; tier: number }[] | null) ?? [];
  const isProfileComplete = profile?.gpa != null;

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight">
          Welcome back,{" "}
          <span className="text-[#4c328a]">{displayName}</span> 👋
        </h1>
        <p className="mt-2 text-muted-foreground">
          Here&apos;s everything you can do on Collegance today.
        </p>
      </div>

      {/* Profile info card */}
      <div className="mb-8 rounded-xl border border-border bg-background p-6 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-semibold text-foreground">My Profile</h2>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {isProfileComplete
                ? "Your academic information is up to date."
                : "Complete your profile to get better college recommendations."}
            </p>
          </div>
          <Link
            href="/onboarding"
            className="shrink-0 rounded-lg border border-[#4c328a] px-4 py-1.5 text-sm font-medium text-[#4c328a] transition-colors hover:bg-[#4c328a] hover:text-white"
          >
            {isProfileComplete ? "Edit Information" : "Fill in Information"}
          </Link>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs text-muted-foreground">Student Type</p>
            <p className="mt-0.5 text-sm font-medium text-foreground">{studentTypeLabel}{collegeGoalLabel ? ` → ${collegeGoalLabel}` : ""}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">GPA</p>
            <p className="mt-0.5 text-sm font-medium text-foreground">{profile?.gpa ?? "Not set"}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Test Score</p>
            <p className="mt-0.5 text-sm font-medium text-foreground">{testScoreLabel}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Activities</p>
            <p className="mt-0.5 text-sm font-medium text-foreground">
              {activities.length > 0 ? `${activities.length} added` : "None added"}
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <Link
            key={feature.title}
            href={feature.href}
            className="group flex flex-col gap-3 rounded-xl border border-border bg-background p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#4c328a]/10 text-[#4c328a]">
              {feature.icon}
            </div>
            <div>
              <h2 className="font-semibold text-foreground group-hover:text-[#4c328a] transition-colors">
                {feature.title}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
