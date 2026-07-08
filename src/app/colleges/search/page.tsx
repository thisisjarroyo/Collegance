"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { COLLEGES } from "~/data/colleges";
import type { College } from "~/data/colleges";
import { cn } from "~/lib/utils";

const ALL_MAJORS = Array.from(new Set(COLLEGES.flatMap((c) => c.majors))).sort();
const MAX_TUITION = 75000;
const MIN_SAT_DEFAULT = 1000;
const MIN_ACT_DEFAULT = 18;
const SAT_RANGE = 80;
const ACT_RANGE = 3;

const RANK_BORDER = [
  "border-2 border-yellow-500",
  "border-2 border-slate-400",
  "border-2 border-amber-700",
];

const STATE_NAMES: Record<string, string> = {
  AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California",
  CO: "Colorado", CT: "Connecticut", DE: "Delaware", DC: "District of Columbia",
  FL: "Florida", GA: "Georgia", HI: "Hawaii", ID: "Idaho", IL: "Illinois",
  IN: "Indiana", IA: "Iowa", KS: "Kansas", KY: "Kentucky", LA: "Louisiana",
  ME: "Maine", MD: "Maryland", MA: "Massachusetts", MI: "Michigan", MN: "Minnesota",
  MS: "Mississippi", MO: "Missouri", MT: "Montana", NE: "Nebraska", NV: "Nevada",
  NH: "New Hampshire", NJ: "New Jersey", NM: "New Mexico", NY: "New York",
  NC: "North Carolina", ND: "North Dakota", OH: "Ohio", OK: "Oklahoma", OR: "Oregon",
  PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina", SD: "South Dakota",
  TN: "Tennessee", TX: "Texas", UT: "Utah", VT: "Vermont", VA: "Virginia",
  WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming",
};

function stateAbbr(location: string) {
  return location.split(",").pop()?.trim() ?? "";
}

function stateName(abbr: string) {
  return STATE_NAMES[abbr] ?? abbr;
}

const STATES = Array.from(new Set(COLLEGES.map((c) => stateAbbr(c.location)))).sort((a, b) =>
  stateName(a).localeCompare(stateName(b)),
);

const NAME_STOPWORDS = new Set(["of", "the", "and", "at", "for", "&"]);

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter((w) => !NAME_STOPWORDS.has(w.toLowerCase()))
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 4);
}

function CollegeCard({
  college,
  major,
  majorRank,
  state,
  stateRank,
  position,
}: {
  college: College;
  major: string;
  majorRank: Map<number, number> | null;
  state: string;
  stateRank: Map<number, number> | null;
  position: number;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const medalBorder = RANK_BORDER[position];

  return (
    <div
      className={cn(
        "flex flex-col rounded-lg bg-card p-5 gap-4 transition-shadow hover:shadow-md",
        medalBorder ?? "border border-border",
      )}
    >
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-white overflow-hidden">
          {!imgFailed ? (
            <img
              src={`https://www.google.com/s2/favicons?domain=${college.domain}&sz=128`}
              alt={college.name}
              className="h-9 w-9 object-contain"
              onError={() => setImgFailed(true)}
            />
          ) : (
            <span className="text-[9px] font-bold text-black/60">{initials(college.name)}</span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold leading-snug line-clamp-2">{college.name}</p>
          <p className="text-xs text-muted-foreground mt-0.5">{college.location}</p>
        </div>
      </div>

      {/* Type badge */}
      <div className="flex items-center gap-1.5">
        <span
          className={cn(
            "text-[10px] font-semibold px-2 py-0.5 rounded-full text-white",
            college.type === "Private" ? "bg-violet-600" : "bg-sky-600",
          )}
        >
          {college.type}
        </span>
      </div>

      {/* Ranking */}
      <div className="flex flex-col gap-0.5 -mt-1">
        <p className="text-xs font-semibold text-[#4c328a]">#{college.ranking} Nationally</p>
        {major !== "All" && majorRank?.has(college.id) && (
          <p className="text-xs text-muted-foreground">#{majorRank.get(college.id)} in {major}</p>
        )}
        {state !== "All" && stateRank?.has(college.id) && (
          <p className="text-xs text-muted-foreground">#{stateRank.get(college.id)} in {stateName(state)}</p>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-2">
        <div className="flex flex-col gap-0.5 rounded-md bg-muted/60 p-2">
          <span className="text-[9px] uppercase tracking-wide text-muted-foreground">Acceptance</span>
          <span className="text-sm font-bold text-[#4c328a]">{college.acceptanceRate}%</span>
        </div>
        <div className="flex flex-col gap-0.5 rounded-md bg-muted/60 p-2">
          <span className="text-[9px] uppercase tracking-wide text-muted-foreground">Students</span>
          <span className="text-sm font-bold">{college.size.toLocaleString()}</span>
        </div>
        <div className="flex flex-col gap-0.5 rounded-md bg-muted/60 p-2">
          <span className="text-[9px] uppercase tracking-wide text-muted-foreground">Avg SAT</span>
          <span className="text-sm font-bold">{college.avgSAT}</span>
        </div>
        <div className="flex flex-col gap-0.5 rounded-md bg-muted/60 p-2">
          <span className="text-[9px] uppercase tracking-wide text-muted-foreground">Avg ACT</span>
          <span className="text-sm font-bold">{college.avgACT}</span>
        </div>
      </div>

      {/* My Chances */}
      <Link
        href={`/colleges/my-chances?college=${college.id}`}
        className="flex items-center justify-center gap-1.5 rounded-md border border-border py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-[#4c328a] hover:text-white hover:border-[#4c328a] mt-auto"
      >
        My Chances <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}

function SidebarSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{title}</p>
      {children}
    </div>
  );
}

export default function CollegeSearchPage() {
  const [search, setSearch] = useState("");
  const [state, setState] = useState("All");
  const [type, setType] = useState<"All" | "Public" | "Private">("All");
  const [maxTuition, setMaxTuition] = useState(MAX_TUITION);
  const [minGPA, setMinGPA] = useState(0);
  const [major, setMajor] = useState("All");
  const [targetSAT, setTargetSAT] = useState(0);
  const [targetACT, setTargetACT] = useState(0);

  const hasFilters =
    state !== "All" ||
    type !== "All" ||
    maxTuition < MAX_TUITION ||
    minGPA > 0 ||
    major !== "All" ||
    targetSAT > 0 ||
    targetACT > 0;

  function resetFilters() {
    setState("All");
    setType("All");
    setMaxTuition(MAX_TUITION);
    setMinGPA(0);
    setMajor("All");
    setTargetSAT(0);
    setTargetACT(0);
  }

  // National ranking is the site's blended "Overall Rank" — an average across
  // sources like US News, Forbes, and Niche — so the default (no filters) view
  // is always sorted by that composite ranking, best first.
  const majorRank = useMemo(() => {
    if (major === "All") return null;
    const map = new Map<number, number>();
    COLLEGES.filter((c) => c.majors.includes(major))
      .sort((a, b) => a.ranking - b.ranking)
      .forEach((c, i) => map.set(c.id, i + 1));
    return map;
  }, [major]);

  const stateRank = useMemo(() => {
    if (state === "All") return null;
    const map = new Map<number, number>();
    COLLEGES.filter((c) => stateAbbr(c.location) === state)
      .sort((a, b) => a.ranking - b.ranking)
      .forEach((c, i) => map.set(c.id, i + 1));
    return map;
  }, [state]);

  // Major is intentionally NOT a hard filter: each college's `majors` list is
  // only its top 5, not an exhaustive catalog, so excluding on it would wrongly
  // drop colleges (e.g. picking Engineering + New Jersey should still show every
  // NJ college, not just the ones where Engineering happens to be a top-5 major).
  // It only reorders results — matches float to the top — and adds the
  // "#Y in {Major}" context on the card.
  const results = useMemo(() => {
    return COLLEGES.filter((c) => {
      if (search && !c.name.toLowerCase().includes(search.toLowerCase())) return false;
      if (state !== "All" && stateAbbr(c.location) !== state) return false;
      if (type !== "All" && c.type !== type) return false;
      if (maxTuition < MAX_TUITION && c.tuition > maxTuition) return false;
      if (minGPA > 0 && c.avgGPA < minGPA) return false;
      if (targetSAT > 0 && Math.abs(c.avgSAT - targetSAT) > SAT_RANGE) return false;
      if (targetACT > 0 && Math.abs(c.avgACT - targetACT) > ACT_RANGE) return false;
      return true;
    }).sort((a, b) => {
      if (major !== "All") {
        const aMatch = a.majors.includes(major) ? 0 : 1;
        const bMatch = b.majors.includes(major) ? 0 : 1;
        if (aMatch !== bMatch) return aMatch - bMatch;
      }
      return a.ranking - b.ranking;
    });
  }, [search, state, type, maxTuition, minGPA, major, targetSAT, targetACT]);

  return (
    <div className="mx-auto flex max-w-6xl gap-6 px-4 py-8">
      {/* Sidebar */}
      <aside className="w-44 shrink-0 self-start sticky top-6">
        <div className="rounded-lg border border-border bg-background p-3 flex flex-col gap-4 max-h-[calc(100vh-5rem)] overflow-y-auto">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">Filters</p>
            {hasFilters && (
              <button
                onClick={resetFilters}
                className="text-[11px] text-muted-foreground hover:text-foreground transition-colors"
              >
                Reset all
              </button>
            )}
          </div>

          <SidebarSection title="State">
            <select
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="w-full rounded-md border border-border bg-background px-2 py-1.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-[#4c328a]"
            >
              <option value="All">All States</option>
              {STATES.map((s) => (
                <option key={s} value={s}>{stateName(s)}</option>
              ))}
            </select>
          </SidebarSection>

          <SidebarSection title="Public / Private">
            <div className="flex flex-col gap-1.5">
              {(["All", "Public", "Private"] as const).map((opt) => (
                <label key={opt} className="flex items-center gap-2 cursor-pointer text-xs">
                  <input
                    type="radio"
                    name="type"
                    value={opt}
                    checked={type === opt}
                    onChange={() => setType(opt)}
                    className="accent-[#4c328a]"
                  />
                  {opt}
                </label>
              ))}
            </div>
          </SidebarSection>

          <SidebarSection title="Costs (Tuition)">
            <input
              type="range"
              min={30000}
              max={MAX_TUITION}
              step={1000}
              value={maxTuition}
              onChange={(e) => setMaxTuition(Number(e.target.value))}
              className="w-full accent-[#4c328a]"
            />
            <p className="text-xs text-muted-foreground">
              {maxTuition >= MAX_TUITION ? "No limit" : `Up to $${(maxTuition / 1000).toFixed(0)}k / yr`}
            </p>
          </SidebarSection>

          <SidebarSection title="Avg GPA">
            <select
              value={minGPA}
              onChange={(e) => setMinGPA(Number(e.target.value))}
              className="w-full rounded-md border border-border bg-background px-2 py-1.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-[#4c328a]"
            >
              <option value={0}>Any GPA</option>
              <option value={3.5}>3.5+</option>
              <option value={3.7}>3.7+</option>
              <option value={3.8}>3.8+</option>
              <option value={3.9}>3.9+</option>
              <option value={4.0}>4.0+</option>
            </select>
          </SidebarSection>

          <SidebarSection title="Major">
            <select
              value={major}
              onChange={(e) => setMajor(e.target.value)}
              className="w-full rounded-md border border-border bg-background px-2 py-1.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-[#4c328a]"
            >
              <option value="All">All Majors</option>
              {ALL_MAJORS.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </SidebarSection>

          <SidebarSection title="Your SAT Score">
            <input
              type="range"
              min={MIN_SAT_DEFAULT}
              max={1600}
              step={10}
              value={targetSAT || MIN_SAT_DEFAULT}
              onChange={(e) => {
                const val = Number(e.target.value);
                setTargetSAT(val === MIN_SAT_DEFAULT ? 0 : val);
              }}
              className="w-full accent-[#4c328a]"
            />
            <p className="text-xs text-muted-foreground">
              {targetSAT === 0 ? "Any score" : `Within ${SAT_RANGE} pts of ${targetSAT}`}
            </p>
          </SidebarSection>

          <SidebarSection title="Your ACT Score">
            <input
              type="range"
              min={MIN_ACT_DEFAULT}
              max={36}
              step={1}
              value={targetACT || MIN_ACT_DEFAULT}
              onChange={(e) => {
                const val = Number(e.target.value);
                setTargetACT(val === MIN_ACT_DEFAULT ? 0 : val);
              }}
              className="w-full accent-[#4c328a]"
            />
            <p className="text-xs text-muted-foreground">
              {targetACT === 0 ? "Any score" : `Within ${ACT_RANGE} pts of ${targetACT}`}
            </p>
          </SidebarSection>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        {/* Search bar */}
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            width="15"
            height="15"
            viewBox="0 0 15 15"
            fill="none"
          >
            <path
              d="M10 6.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Zm-.82 3.59a4.5 4.5 0 1 1 .7-.7l2.76 2.75a.5.5 0 1 1-.7.7L9.18 10.1Z"
              fill="currentColor"
              fillRule="evenodd"
              clipRule="evenodd"
            />
          </svg>
          <input
            type="text"
            placeholder="Search colleges..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-border bg-background py-2.5 pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-[#4c328a]"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Clear search"
            >
              <svg width="13" height="13" viewBox="0 0 13 13" fill="currentColor">
                <path d="M1 1l11 11M12 1L1 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
          )}
        </div>

        {/* Result meta */}
        <div className="flex items-center gap-2">
          <p className="text-sm text-muted-foreground">
            {results.length === 0
              ? "No colleges found"
              : `${results.length} college${results.length !== 1 ? "s" : ""}`}
          </p>
          {hasFilters && (
            <span className="rounded bg-[#4c328a]/10 px-1.5 py-0.5 text-[10px] font-medium text-[#4c328a]">
              Filtered
            </span>
          )}
        </div>

        {/* Cards grid */}
        {results.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((college, i) => (
              <CollegeCard
                key={college.id}
                college={college}
                major={major}
                majorRank={majorRank}
                state={state}
                stateRank={stateRank}
                position={i}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 py-20 text-muted-foreground">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth="1.5" />
              <path d="M23 23l8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M13 16h6M16 13v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <p className="text-sm">No colleges match your filters.</p>
            <button
              onClick={resetFilters}
              className="text-xs text-[#4c328a] hover:underline"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
