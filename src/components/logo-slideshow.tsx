"use client";

import { useEffect, useState } from "react";

const STATE_SCHOOLS = [
  { abbr: "UVA",   name: "UVA",          bg: "#ffffff", domain: "virginia.edu" },
  { abbr: "RU",    name: "Rutgers",      bg: "#ffffff", domain: "rutgers.edu" },
  { abbr: "UT",    name: "Texas",        bg: "#ffffff", domain: "utexas.edu" },
  { abbr: "PSU",   name: "Penn State",   bg: "#ffffff", domain: "psu.edu" },
  { abbr: "UIUC",  name: "Illinois",     bg: "#ffffff", domain: "illinois.edu" },
  { abbr: "UD",    name: "Delaware",     bg: "#ffffff", domain: "udel.edu" },
  { abbr: "UMass", name: "UMass",        bg: "#ffffff", domain: "umass.edu" },
  { abbr: "UH",    name: "Hawaii",       bg: "#ffffff", domain: "hawaii.edu" },
  { abbr: "NE",    name: "Nebraska",     bg: "#ffffff", domain: "unl.edu" },
  { abbr: "UVM",   name: "Vermont",      bg: "#ffffff", domain: "uvm.edu" },
];

export function LogoSlideshow() {
  const [index, setIndex] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % STATE_SCHOOLS.length);
      setImgFailed(false);
    }, 2000);
    return () => clearInterval(id);
  }, []);

  const school = STATE_SCHOOLS[index];

  return (
    <div className="flex items-center justify-center h-52 w-full">
      <div
        key={index}
        title={school.name}
        className="logo-fade flex h-40 w-40 items-center justify-center rounded-full overflow-hidden border border-black/10 shadow-lg"
        style={{ background: school.bg }}
      >
        {!imgFailed ? (
          <img
            src={`https://www.google.com/s2/favicons?domain=${school.domain}&sz=128`}
            alt={school.name}
            className="h-24 w-24 object-contain"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <span className="text-sm font-bold text-black/70">{school.abbr}</span>
        )}
      </div>
    </div>
  );
}
