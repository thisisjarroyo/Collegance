"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function StatsInputPage() {
  const router = useRouter();
  const [gpa, setGpa] = useState("");
  const [testType, setTestType] = useState<"sat" | "act" | "neither" | "">("");
  const [testScore, setTestScore] = useState("");
  const [ec1, setEc1] = useState("");
  const [ec2, setEc2] = useState("");
  const [ec3, setEc3] = useState("");

  const needsScore = testType === "sat" || testType === "act";
  const gpaNum = parseFloat(gpa);
  const gpaValid = gpa !== "" && !isNaN(gpaNum) && gpaNum >= 0 && gpaNum <= 5;
  const testValid =
    testType !== "" &&
    (!needsScore || (testScore !== "" && !isNaN(parseFloat(testScore))));
  const ecsValid =
    ec1.trim().length > 0 && ec2.trim().length > 0 && ec3.trim().length > 0;
  const isComplete = gpaValid && testValid && ecsValid;

  function handleFindOut() {
    if (!isComplete) return;
    const params = new URLSearchParams({
      gpa,
      type: testType,
      score: needsScore ? testScore : "0",
      ec1: ec1.trim(),
      ec2: ec2.trim(),
      ec3: ec3.trim(),
    });
    router.push(`/stats/calculator/results?${params.toString()}`);
  }

  return (
    <main className="min-h-[calc(100vh-3.5rem)] bg-background py-12 px-4">
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="inline-block rounded-full bg-[#4c328a]/10 px-4 py-1.5 text-sm font-semibold text-[#4c328a] mb-4">
            Your Profile
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground mb-2">
            Enter Your Information
          </h1>
          <p className="text-sm text-muted-foreground">
            Fill in all fields below to get your personalized results.
          </p>
        </div>

        <div className="space-y-5">
          {/* GPA */}
          <div className="rounded-2xl border border-border bg-card p-5">
            <label className="block text-sm font-semibold text-foreground mb-1.5">
              GPA{" "}
              <span className="font-normal text-muted-foreground">(0.0 – 5.0)</span>
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              max="5"
              placeholder="e.g. 3.8"
              value={gpa}
              onChange={(e) => setGpa(e.target.value)}
              className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#4c328a]/40 focus:border-[#4c328a] transition-colors"
            />
          </div>

          {/* Test Type */}
          <div className="rounded-2xl border border-border bg-card p-5">
            <label className="block text-sm font-semibold text-foreground mb-3">
              Standardized Test Score
            </label>
            <div className="grid grid-cols-3 gap-2 mb-4">
              {(["sat", "act", "neither"] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => {
                    setTestType(type);
                    setTestScore("");
                  }}
                  className={`rounded-lg border py-2.5 text-sm font-medium transition-colors ${
                    testType === type
                      ? "border-[#4c328a] bg-[#4c328a] text-white"
                      : "border-border text-muted-foreground hover:border-[#4c328a]/40 hover:text-foreground"
                  }`}
                >
                  {type === "sat" ? "SAT" : type === "act" ? "ACT" : "Neither"}
                </button>
              ))}
            </div>
            {needsScore && (
              <input
                type="number"
                placeholder={
                  testType === "sat"
                    ? "Score (400 – 1600)"
                    : "Score (1 – 36)"
                }
                value={testScore}
                onChange={(e) => setTestScore(e.target.value)}
                min={testType === "sat" ? 400 : 1}
                max={testType === "sat" ? 1600 : 36}
                className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#4c328a]/40 focus:border-[#4c328a] transition-colors"
              />
            )}
          </div>

          {/* Extracurriculars */}
          <div className="rounded-2xl border border-border bg-card p-5">
            <label className="block text-sm font-semibold text-foreground mb-1">
              Top 3 Extracurricular Activities
            </label>
            <p className="text-xs text-muted-foreground mb-4">
              Be specific — include your role, any awards, or notable achievements.
            </p>
            <div className="space-y-3">
              {[
                {
                  value: ec1,
                  setter: setEc1,
                  placeholder: "e.g. Student Council President, organized school-wide events",
                },
                {
                  value: ec2,
                  setter: setEc2,
                  placeholder: "e.g. Varsity Basketball Captain, 2× All-State selection",
                },
                {
                  value: ec3,
                  setter: setEc3,
                  placeholder: "e.g. Volunteer at local food bank, 200+ hours logged",
                },
              ].map((field, i) => (
                <div key={i}>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">
                    Activity {i + 1}
                  </label>
                  <input
                    type="text"
                    placeholder={field.placeholder}
                    value={field.value}
                    onChange={(e) => field.setter(e.target.value)}
                    className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#4c328a]/40 focus:border-[#4c328a] transition-colors"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Find Out Button — appears when all fields are complete */}
        <div
          className={`mt-8 text-center transition-all duration-500 ${
            isComplete
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-3 pointer-events-none"
          }`}
        >
          <button
            type="button"
            onClick={handleFindOut}
            className="rounded-xl bg-[#4c328a] px-14 py-4 text-base font-semibold text-white shadow-md hover:bg-[#3b2570] transition-colors"
          >
            Find out...
          </button>
        </div>

        {/* Back link */}
        <div className="mt-6 text-center">
          <Link
            href="/stats/calculator"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Back
          </Link>
        </div>
      </div>
    </main>
  );
}
