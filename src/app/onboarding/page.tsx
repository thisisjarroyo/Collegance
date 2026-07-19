import { redirect } from "next/navigation";
import { createClient } from "~/lib/supabase/server";
import { OnboardingFlow } from "./OnboardingFlow";

export default async function OnboardingPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("user_profiles")
    .select("student_type, college_goal, gpa, sat_score, act_score, extracurriculars")
    .eq("id", user.id)
    .single();

  return (
    <OnboardingFlow
      initialData={{
        studentType: profile?.student_type as "high_school" | "community_college" | null,
        collegeGoal: profile?.college_goal as "4_year" | "community_college" | null,
        gpa: profile?.gpa as number | null,
        satScore: profile?.sat_score as number | null,
        actScore: profile?.act_score as number | null,
        extracurriculars: (profile?.extracurriculars as { name: string; tier: 1 | 2 | 3 }[]) ?? [],
      }}
    />
  );
}
