"use client";

import { useState } from "react";
import type { Spec, Variety } from "@/data/products";

const HIGHLIGHTS = [
  { label: "Yield Potential", icon: "fa-seedling" },
  { label: "Maturity Days", icon: "fa-calendar-alt" },
  { label: "Oil Content", icon: "fa-tint" },
];

const GROUPS = [
  { key: "adaptability", title: "Adaptability" },
  { key: "agronomy", title: "Agronomy" },
  { key: "characteristics", title: "Characteristics" },
] as const;

const shortName = (name: string) => name.replace(/\s+(CASTOR\s+)?HYBRID SEEDS$/i, "");
const findSpec = (specs: Spec[], label: string) => specs.find((s) => s.label === label)?.value;

function SpecGroup({ title, specs }: { title: string; specs: Spec[] }) {
  return (
    <div className="col-md-6 col-lg-4">
      <div className="spec-card h-100 rounded bg-white p-4">
        <h5 className="text-primary mb-3">{title}</h5>
        <ul className="list-unstyled mb-0">
          {specs.map((spec) => (
            <li key={spec.label} className="mb-2">
              <strong>{spec.label}:</strong> {spec.value}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CompareTable({ varieties }: { varieties: Variety[] }) {
  return (
    <div className="table-responsive">
      <table className="table table-bordered align-middle bg-white mb-0 compare-table">
        <thead>
          <tr>
            <th scope="col">&nbsp;</th>
            {varieties.map((v) => (
              <th key={v.name} scope="col" className="text-primary">
                {shortName(v.name)}
              </th>
            ))}
          </tr>
        </thead>
        {GROUPS.map(({ key, title }) => {
          const labels = [...new Set(varieties.flatMap((v) => v[key].map((s) => s.label)))];
          return (
            <tbody key={key}>
              <tr className="table-light">
                <th colSpan={varieties.length + 1}>{title}</th>
              </tr>
              {labels.map((label) => (
                <tr key={label}>
                  <th scope="row" className="fw-semibold">
                    {label}
                  </th>
                  {varieties.map((v) => (
                    <td key={v.name}>{findSpec(v[key], label) ?? "—"}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          );
        })}
      </table>
    </div>
  );
}

/** Tabbed view of one variety at a time, plus a side-by-side comparison table. */
export function VarietyExplorer({ varieties }: { varieties: Variety[] }) {
  const [active, setActive] = useState(0);
  const [compare, setCompare] = useState(false);
  const variety = varieties[active];

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-center gap-2 mb-4" role="tablist">
        {!compare &&
          varieties.map((v, i) => (
            <button
              key={v.name}
              type="button"
              role="tab"
              aria-selected={i === active}
              className={`btn rounded-pill px-4 py-2 ${i === active ? "btn-primary text-white" : "btn-light text-primary"}`}
              onClick={() => setActive(i)}
            >
              {shortName(v.name)}
            </button>
          ))}
        {varieties.length > 1 && (
          <button
            type="button"
            aria-pressed={compare}
            className={`btn rounded-pill px-4 py-2 ${compare ? "btn-primary text-white" : "btn-light text-primary"}`}
            onClick={() => setCompare((c) => !c)}
          >
            <i className="fa fa-columns me-2" />
            {compare ? "Back to varieties" : "Compare all"}
          </button>
        )}
      </div>

      {compare ? (
        <CompareTable varieties={varieties} />
      ) : (
        <div key={variety.name} className="animated fadeIn" role="tabpanel">
          <h3 className="text-center mb-4">{variety.name}</h3>
          <div className="row g-3 justify-content-center mb-4">
            {HIGHLIGHTS.map(({ label, icon }) => {
              const value = findSpec(variety.characteristics, label);
              return (
                value && (
                  <div key={label} className="col-sm-6 col-lg-4">
                    <div className="highlight-chip rounded text-center p-3 h-100">
                      <i className={`fa ${icon} fa-lg mb-2`} />
                      <div className="small text-uppercase">{label}</div>
                      <div className="fs-5 fw-semibold">{value.replace(/\s*\(1 ha.*\)$/, "")}</div>
                    </div>
                  </div>
                )
              );
            })}
          </div>
          <div className="row g-4">
            {GROUPS.map(({ key, title }) => (
              <SpecGroup key={key} title={title} specs={variety[key]} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
