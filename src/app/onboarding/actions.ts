"use server";

import { redirect } from "next/navigation";
import { createClient } from "~/lib/supabase/server";

export async function saveOnboarding(data: {
  studentType: "high_school" | "community_college";
  collegeGoal: "4_year" | "community_college" | null;
  gpa: string;
  testType: "sat" | "act" | null;
  testScore: string;
  extracurriculars: { name: string; tier: 1 | 2 | 3 }[];
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const gpaNum = data.gpa ? parseFloat(data.gpa) : null;
  const scoreNum = data.testScore ? parseInt(data.testScore, 10) : null;

  const { error } = await supabase.from("user_profiles").upsert({
    id: user.id,
    student_type: data.studentType,
    college_goal: data.collegeGoal,
    gpa: gpaNum,
    sat_score: data.testType === "sat" ? scoreNum : null,
    act_score: data.testType === "act" ? scoreNum : null,
    extracurriculars: data.extracurriculars,
    onboarding_completed: true,
  });

  if (error) throw new Error(error.message);

  redirect("/dashboard");
}
