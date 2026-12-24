"use client";

import { useState } from "react";
import { skillGroups, type Language } from "./portfolio-data";

export function SkillPanels({ lang }: { lang: Language }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="skill-panels">
      {skillGroups.map((group, index) => (
        <div key={group.title.en} className="skill-panel" data-open={index === open || undefined}>
          <h3>
            <button type="button" aria-expanded={index === open} aria-controls={`skill-${index}`} onClick={() => setOpen(index)}>
              {group.title[lang]}
            </button>
          </h3>
          <div id={`skill-${index}`} className="skill-body">
            <div>
              <p>{group.desc[lang]}</p>
              <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
