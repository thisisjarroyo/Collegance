"use client";

const COLLEGES = [
  { name: "Harvard",       domain: "harvard.edu" },
  { name: "MIT",           domain: "mit.edu" },
  { name: "Stanford",      domain: "stanford.edu" },
  { name: "Yale",          domain: "yale.edu" },
  { name: "Princeton",     domain: "princeton.edu" },
  { name: "Columbia",      domain: "columbia.edu" },
  { name: "UPenn",         domain: "upenn.edu" },
  { name: "Duke",          domain: "duke.edu" },
  { name: "Northwestern",  domain: "northwestern.edu" },
  { name: "Johns Hopkins", domain: "jhu.edu" },
  { name: "UCLA",          domain: "ucla.edu" },
  { name: "Michigan",      domain: "umich.edu" },
  { name: "UNC",           domain: "unc.edu" },
  { name: "UVA",           domain: "virginia.edu" },
  { name: "Georgia Tech",  domain: "gatech.edu" },
  { name: "Wisconsin",     domain: "wisc.edu" },
  { name: "Ohio State",    domain: "osu.edu" },
  { name: "UC Berkeley",   domain: "berkeley.edu" },
  { name: "Florida",       domain: "ufl.edu" },
  { name: "Texas",         domain: "utexas.edu" },
];

const NUM_COLS = 8;

export function HeroBackground() {
  return (
    <div className="absolute inset-0 flex overflow-hidden" aria-hidden="true">
      {Array.from({ length: NUM_COLS }, (_, ci) => {
        const offset = (ci * 3) % COLLEGES.length;
        const rotated = [...COLLEGES.slice(offset), ...COLLEGES.slice(0, offset)];
        const doubled = [...rotated, ...rotated];
        const isDown = ci % 2 !== 0;
        return (
          <div key={ci} className="flex-1 overflow-hidden">
            <div className={`flex flex-col ${isDown ? "escalator-down" : "escalator-up"}`}>
              {doubled.map((college, i) => (
                <div key={i} className="h-[68px] flex items-center justify-center shrink-0">
                  <div className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center overflow-hidden shadow-sm">
                    <img
                      src={`https://www.google.com/s2/favicons?domain=${college.domain}&sz=128`}
                      alt=""
                      className="h-8 w-8 object-contain"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
