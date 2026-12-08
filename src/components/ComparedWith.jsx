import React from "react";
import { compareLinksFor } from "../data/queryOwners";

/**
 * "Compared with other providers": the comparison pages beside an owner page
 * (`data/queryOwners.ts`). Shown whenever the comparison page exists, whatever
 * its index state, so the link doesn't come and go with a 120-day re-check.
 */
const ComparedWith = ({ owner, className = "mt-7" }) => {
  const links = compareLinksFor(owner);
  if (links.length === 0) return null;
  return (
    <div className={`${className} border-l border-surface-border pl-4 text-left`}>
      <p className="text-[12px] font-medium uppercase tracking-widest text-text-muted">
        Compared with other providers
      </p>
      <ul className="mt-2.5 flex flex-col gap-1.5">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="text-[15px] font-medium text-text underline decoration-surface-border underline-offset-4 transition-colors hover:decoration-text"
            >
              {link.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ComparedWith;
