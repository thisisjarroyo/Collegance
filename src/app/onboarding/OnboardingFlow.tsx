"use client";

import { useState, useTransition } from "react";
import { saveOnboarding } from "./actions";
import { cn } from "~/lib/utils";

type StudentType = "high_school" | "community_college";
type CollegeGoal = "4_year" | "community_college";
type TestType = "sat" | "act";

interface Extracurricular {
  id: string;
  name: string;
  tier: 1 | 2 | 3;
}

interface InitialData {
  studentType?: "high_school" | "community_college" | null;
  collegeGoal?: "4_year" | "community_college" | null;
  gpa?: number | null;
  satScore?: number | null;
  actScore?: number | null;
  extracurriculars?: { name: string; tier: 1 | 2 | 3 }[];
}

let _activityCounter = 0;
function nextId() { return String(++_activityCounter); }

const TIERS = [
  {
    value: 1 as const,
    label: "Participant",
    description: "Club/team member, basic volunteering, generic participation",
  },
  {
    value: 2 as const,
    label: "Notable",
    description: "Leadership role, job, award, passion project, non-profit work",
  },
  {
    value: 3 as const,
    label: "Elite",
    description: "Prestigious program, published research, major initiative with real-world impact",
  },
];

function SelectionCard({
  onClick,
  icon,
  title,
  description,
}: {
  onClick: () => void;
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex flex-col gap-3 rounded-xl border border-border bg-background p-6 text-left shadow-sm transition-all hover:border-[#4c328a] hover:shadow-md"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#4c328a]/10 text-[#4c328a] transition-colors group-hover:bg-[#4c328a] group-hover:text-white">
        {icon}
      </div>
      <div>
        <h2 className="font-semibold text-foreground">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
    </button>
  );
}

export function OnboardingFlow({ initialData }: { initialData?: InitialData }) {
  const isEditing = !!initialData?.studentType;
  const [step, setStep] = useState(isEditing ? 2 : 0);
  const [studentType, setStudentType] = useState<StudentType | null>(initialData?.studentType ?? null);
  const [collegeGoal, setCollegeGoal] = useState<CollegeGoal | null>(initialData?.collegeGoal ?? null);
  const [gpa, setGpa] = useState(initialData?.gpa?.toString() ?? "");
  const [testType, setTestType] = useState<TestType>(initialData?.actScore != null ? "act" : "sat");
  const [testScore, setTestScore] = useState(
    (initialData?.actScore != null ? initialData.actScore : initialData?.satScore)?.toString() ?? "",
  );
  const [extracurriculars, setExtracurriculars] = useState<Extracurricular[]>(
    initialData?.extracurriculars?.map((ec) => ({ ...ec, id: nextId() })) ?? [],
  );
  const [isPending, startTransition] = useTransition();

  const totalSteps = studentType === "community_college" ? 2 : 3;
  const currentStepNum = step === 0 ? 1 : step === 1 ? 2 : totalSteps;

  function selectStudentType(type: StudentType) {
    setStudentType(type);
    setStep(type === "community_college" ? 2 : 1);
  }

  function selectCollegeGoal(goal: CollegeGoal) {
    setCollegeGoal(goal);
    setStep(2);
  }

  function goBack() {
    if (step === 2 && studentType === "community_college") setStep(0);
    else setStep(step - 1);
  }

  function addActivity() {
    setExtracurriculars([...extracurriculars, { id: nextId(), name: "", tier: 1 }]);
  }

  function removeActivity(i: number) {
    setExtracurriculars(extracurriculars.filter((_, idx) => idx !== i));
  }

  function updateActivity(i: number, field: keyof Extracurricular, value: string | number) {
    setExtracurriculars(
      extracurriculars.map((ec, idx) =>
        idx === i ? { ...ec, [field]: value } : ec,
      ),
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      await saveOnboarding({
        studentType: studentType!,
        collegeGoal: studentType === "high_school" ? collegeGoal : null,
        gpa,
        testType: testScore ? testType : null,
        testScore,
        extracurriculars: extracurriculars.filter((ec) => ec.name.trim()),
      });
    });
  }

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] items-center justify-center px-6 py-12">
      <div className="w-full max-w-2xl">
        {/* Progress header */}
        {step > 0 && (
          <div className="mb-8 flex items-center justify-between">
            <button
              type="button"
              onClick={goBack}
              className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                <path
                  fillRule="evenodd"
                  d="M17 10a.75.75 0 0 1-.75.75H5.612l4.158 3.96a.75.75 0 1 1-1.04 1.08l-5.5-5.25a.75.75 0 0 1 0-1.08l5.5-5.25a.75.75 0 1 1 1.04 1.08L5.612 9.25H16.25A.75.75 0 0 1 17 10Z"
                  clipRule="evenodd"
                />
              </svg>
              Back
            </button>
            <div className="flex items-center gap-2">
              {Array.from({ length: totalSteps }).map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    "h-1.5 w-8 rounded-full transition-colors",
                    i < currentStepNum ? "bg-[#4c328a]" : "bg-border",
                  )}
                />
              ))}
            </div>
          </div>
        )}

        {/* Step 0 — Student type */}
        {step === 0 && (
          <div className="space-y-8">
            <div>
              <p className="text-sm font-medium text-[#4c328a]">Welcome to Collegance</p>
              <h1 className="mt-1 text-3xl font-extrabold tracking-tight">
                Who are you?
              </h1>
              <p className="mt-2 text-muted-foreground">
                Let's personalize your experience based on where you are in your journey.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <SelectionCard
                onClick={() => selectStudentType("high_school")}
                title="High School Student"
                description="Planning for college after graduation"
                icon={
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-6 w-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 3.741-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
                  </svg>
                }
              />
              <SelectionCard
                onClick={() => selectStudentType("community_college")}
                title="Community College Student"
                description="Looking to transfer to a 4-year university"
                icon={
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-6 w-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Z" />
                  </svg>
                }
              />
            </div>
          </div>
        )}

        {/* Step 1 — College goal (high school only) */}
        {step === 1 && (
          <div className="space-y-8">
            <div>
              <p className="text-sm font-medium text-[#4c328a]">Step 2 of 3</p>
              <h1 className="mt-1 text-3xl font-extrabold tracking-tight">
                What's your goal?
              </h1>
              <p className="mt-2 text-muted-foreground">
                This helps us tailor your college recommendations.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <SelectionCard
                onClick={() => selectCollegeGoal("4_year")}
                title="4-Year University"
                description="Bachelor's degree programs at traditional universities"
                icon={
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-6 w-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75Z" />
                  </svg>
                }
              />
              <SelectionCard
                onClick={() => selectCollegeGoal("community_college")}
                title="Community College"
                description="Start at community college and potentially transfer later"
                icon={
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-6 w-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Z" />
                  </svg>
                }
              />
            </div>
          </div>
        )}

        {/* Step 2 — Academic profile */}
        {step === 2 && (
          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <p className="text-sm font-medium text-[#4c328a]">
                Step {totalSteps} of {totalSteps}
              </p>
              <h1 className="mt-1 text-3xl font-extrabold tracking-tight">
                Your academic profile
              </h1>
              <p className="mt-2 text-muted-foreground">
                This helps us match you with the right colleges and scholarships.
              </p>
            </div>

            {/* GPA */}
            <div className="space-y-2">
              <label htmlFor="gpa" className="block text-sm font-medium text-foreground">
                GPA <span className="text-muted-foreground font-normal">(unweighted or weighted)</span>
              </label>
              <input
                id="gpa"
                type="number"
                min="0"
                max="5"
                step="0.01"
                placeholder="e.g. 3.8"
                value={gpa}
                onChange={(e) => setGpa(e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:border-[#4c328a] focus:outline-none focus:ring-2 focus:ring-[#4c328a]/20"
              />
            </div>

            {/* Test scores */}
            <div className="space-y-3">
              <p className="text-sm font-medium text-foreground">
                Test score <span className="text-muted-foreground font-normal">(optional)</span>
              </p>
              <div className="flex gap-2">
                {(["sat", "act"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTestType(t)}
                    className={cn(
                      "rounded-lg border px-4 py-2 text-sm font-medium transition-colors",
                      testType === t
                        ? "border-[#4c328a] bg-[#4c328a] text-white"
                        : "border-border bg-background text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {t.toUpperCase()}
                  </button>
                ))}
              </div>
              <input
                type="number"
                min={testType === "sat" ? 400 : 1}
                max={testType === "sat" ? 1600 : 36}
                placeholder={testType === "sat" ? "400 – 1600" : "1 – 36"}
                value={testScore}
                onChange={(e) => setTestScore(e.target.value)}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:border-[#4c328a] focus:outline-none focus:ring-2 focus:ring-[#4c328a]/20"
              />
            </div>

            {/* Extracurriculars */}
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-foreground">Extracurriculars</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Add as many activities as you want and rate each one.
                </p>
              </div>

              {/* Tier legend */}
              <div className="rounded-lg border border-border bg-muted/30 p-3 space-y-1.5">
                {TIERS.map((tier) => (
                  <div key={tier.value} className="flex gap-2.5 text-xs text-muted-foreground">
                    <span className={cn(
                      "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold",
                      tier.value === 1 && "bg-zinc-200 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200",
                      tier.value === 2 && "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
                      tier.value === 3 && "bg-[#4c328a]/15 text-[#4c328a]",
                    )}>
                      {tier.value}
                    </span>
                    <span>
                      <span className="font-medium text-foreground">{tier.label}</span>
                      {" — "}
                      {tier.description}
                    </span>
                  </div>
                ))}
              </div>

              {/* Activity rows */}
              <div className="space-y-2">
                {extracurriculars.map((ec, i) => (
                  <div key={ec.id} className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Activity name"
                      value={ec.name}
                      onChange={(e) => updateActivity(i, "name", e.target.value)}
                      className="min-w-0 flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-[#4c328a] focus:outline-none focus:ring-2 focus:ring-[#4c328a]/20"
                    />
                    <div className="flex gap-1">
                      {TIERS.map((tier) => (
                        <button
                          key={tier.value}
                          type="button"
                          title={tier.label}
                          onClick={() => updateActivity(i, "tier", tier.value)}
                          className={cn(
                            "h-8 w-8 rounded-lg border text-xs font-bold transition-colors",
                            ec.tier === tier.value
                              ? tier.value === 1
                                ? "border-zinc-500 bg-zinc-600 text-white"
                                : tier.value === 2
                                ? "border-blue-500 bg-blue-600 text-white"
                                : "border-[#4c328a] bg-[#4c328a] text-white"
                              : "border-border bg-background text-muted-foreground hover:text-foreground",
                          )}
                        >
                          {tier.value}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeActivity(i)}
                      className="text-muted-foreground transition-colors hover:text-foreground"
                      aria-label="Remove activity"
                    >
                      <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                        <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={addActivity}
                className="flex items-center gap-1.5 text-sm font-medium text-[#4c328a] transition-opacity hover:opacity-70"
              >
                <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                  <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
                </svg>
                Add activity
              </button>
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full rounded-lg bg-[#4c328a] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {isPending ? "Saving…" : isEditing ? "Save changes →" : "Finish & go to dashboard →"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
