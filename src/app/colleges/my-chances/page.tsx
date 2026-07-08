"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { COLLEGES } from "~/data/colleges";

export default function MyChancesPage() {
  return (
    <Suspense>
      <MyChancesContent />
    </Suspense>
  );
}

function MyChancesContent() {
  const searchParams = useSearchParams();
  const collegeId = Number(searchParams.get("college"));
  const college = COLLEGES.find((c) => c.id === collegeId);

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-4 py-24 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#4c328a]/10">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2 2 7l10 5 10-5-10-5Zm0 10L2 7v10l10 5 10-5V7l-10 5Z"
            stroke="#4c328a"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h1 className="text-2xl font-bold tracking-tight">
        {college ? `My Chances at ${college.name}` : "My Chances"}
      </h1>
      <p className="max-w-md text-sm text-muted-foreground">
        This tool is still in the works. Soon you&apos;ll be able to enter your GPA, test
        scores, and activities to see a personalized estimate of your admission chances
        {college ? ` at ${college.name}` : ""}.
      </p>
      <Link
        href="/colleges/search"
        className="mt-2 flex items-center gap-1.5 rounded-md border border-border px-4 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-[#4c328a] hover:text-white hover:border-[#4c328a]"
      >
        <span aria-hidden="true">←</span> Back to search
      </Link>
    </div>
  );
}
