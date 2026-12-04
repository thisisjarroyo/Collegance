import Link from "next/link";

export default function CommunityCollegePage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-4 py-24 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#4c328a]/10">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4c328a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Z" />
        </svg>
      </div>
      <h1 className="text-2xl font-bold tracking-tight">Community Colleges</h1>
      <p className="max-w-md text-sm text-muted-foreground">
        This section is still being built. Soon you&apos;ll be able to explore community
        college transfer pathways that can save you thousands while keeping your
        four-year university dream on track.
      </p>
      <Link
        href="/dashboard"
        className="mt-2 flex items-center gap-1.5 rounded-md border border-border px-4 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-[#4c328a] hover:text-white hover:border-[#4c328a]"
      >
        <span aria-hidden="true">←</span> Back to dashboard
      </Link>
    </div>
  );
}
