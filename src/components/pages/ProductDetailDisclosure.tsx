"use client";

import { useSite } from "@/components/layout/Locale";

import { useState } from "react";
import type { ProductSpecGroup } from "@/data/site-content";

interface ProductDetailDisclosureProps {
  specGroups: ProductSpecGroup[];
  trends: { title: string; description: string }[];
  isSolar?: boolean;
}

export function ProductDetailDisclosure({ specGroups, trends, isSolar = false }: ProductDetailDisclosureProps) {
  const { ar } = useSite();
  const [specsOpen, setSpecsOpen] = useState(false);
  const [trendsOpen, setTrendsOpen] = useState(false);
  const [openSolarGroups, setOpenSolarGroups] = useState<Record<string, boolean>>({});

  const toggleSolarGroup = (label: string) => {
    setOpenSolarGroups((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  return (
    <div className="ep-detail-disclosures">
      {isSolar && (
        <div className="ep-solar-groups" aria-label={ar ? "فئات منتجات الطاقة الشمسية" : "Solar product categories"}>
          {specGroups.map((group) => {
            const isOpen = Boolean(openSolarGroups[group.label]);
            return (
              <div key={group.label} className={`ep-solar-group-card${isOpen ? " is-open" : ""}`}>
                <h3>{group.label}</h3>
                {group.summary && <p className="ep-solar-group-summary">{group.summary}</p>}
                <button
                  type="button"
                  className="ep-solar-group-trigger"
                  aria-expanded={isOpen}
                  aria-label={ar ? `قائمة معدات ${group.label}` : `${group.label} equipment list`}
                  onClick={() => toggleSolarGroup(group.label)}
                >
                  <span>{isOpen ? (ar ? "إخفاء المعدات" : "Hide equipment") : ar ? `معدات ${group.label}` : `${group.label} equipment`}</span>
                  <span className="ep-morph-icon" aria-hidden="true">
                    <i />
                    <i />
                  </span>
                </button>
                <ul hidden={!isOpen}>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      )}

      {!isSolar && specGroups.length > 0 && (
        <div className={`ep-disclosure${specsOpen ? " is-open" : ""}`}>
          <button
            type="button"
            className="ep-disclosure-trigger"
            aria-expanded={specsOpen}
            onClick={() => setSpecsOpen((v) => !v)}
          >
            <span>{ar ? <>النطاق الفني والمواصفات</> : <>Technical scope &amp; specifications</>}</span>
            <span className="ep-morph-icon" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
          <div className="ep-disclosure-panel" hidden={!specsOpen}>
            <div className="ep-disclosure-groups">
              {specGroups.map((group) => (
                <div key={group.label}>
                  <h4>{group.label}</h4>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {trends.length > 0 && (
        <div className={`ep-disclosure${trendsOpen ? " is-open" : ""}`}>
          <button
            type="button"
            className="ep-disclosure-trigger"
            aria-expanded={trendsOpen}
            onClick={() => setTrendsOpen((v) => !v)}
          >
            <span>{ar ? <>تطبيقات السوق واتجاهاتها ({trends.length})</> : <>Market applications &amp; trends ({trends.length})</>}</span>
            <span className="ep-morph-icon" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
          <div className="ep-disclosure-panel" hidden={!trendsOpen}>
            <ul className="ep-disclosure-trends">
              {trends.map((trend) => (
                <li key={trend.title}>
                  <strong>{trend.title}:</strong> {trend.description}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
