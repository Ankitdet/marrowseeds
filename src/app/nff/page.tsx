import type { Metadata } from "next";
import Link from "@/components/ui/Link";
import { PageBanner } from "@/components/ui/PageBanner";
import { Reveal } from "@/components/ui/Reveal";
import {
  NFF_BLOCKS,
  NFF_DESCRIPTION,
  NFF_SUBTITLE,
  NFF_TAGLINE,
  NFF_TITLE,
} from "@/data/pages";

export const metadata: Metadata = {
  title: NFF_TITLE,
  description: NFF_DESCRIPTION,
};

export default function NffPage() {
  return (
    <>
      <PageBanner title={NFF_TITLE} />
      <div className="container-fluid bg-light py-5">
        <div className="container py-5">
          <Reveal animation="fadeIn" delay="0.2s" className="mx-auto px-4">
            <div className="section-title text-center mb-3">
              <div className="sub-style">
                <h4 className="sub-title mb-0">
                  &nbsp;&nbsp;&nbsp;{NFF_SUBTITLE}&nbsp;&nbsp;
                </h4>
              </div>
            </div>
            <p className="fs-4 text-center text-primary mb-5">{NFF_TAGLINE}</p>
            <div className="mx-auto" style={{ maxWidth: 900 }}>
              {NFF_BLOCKS.map((block, i) => {
                const headingClass = `${i === 0 ? "" : "mt-4 "}mb-3 text-primary`;
                if (block.type === "list") {
                  return (
                    <div key={block.heading}>
                      <h5 className={headingClass}>{block.heading}</h5>
                      {block.intro && <p className="fs-5 text-start">{block.intro}</p>}
                      <div className="row g-3">
                        {block.items.map((item, n) => (
                          <div key={item.label ?? item.text} className="col-md-6">
                            <div className="nff-card rounded bg-white p-4 h-100">
                              {block.ordered ? (
                                <span className="nff-step">{n + 1}</span>
                              ) : (
                                item.icon && (
                                  <span className="nff-icon" aria-hidden="true">
                                    {item.icon}
                                  </span>
                                )
                              )}
                              <h6 className="text-primary mt-2 mb-2">{item.label}</h6>
                              <p className="mb-0">{item.text}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                }
                return (
                  <div key={block.heading ?? block.text}>
                    {block.heading && <h5 className={headingClass}>{block.heading}</h5>}
                    <p className="fs-5 text-start">{block.text}</p>
                  </div>
                );
              })}
              <div className="text-center mt-5">
                <Link href="/contact-us/" className="btn btn-primary rounded-pill text-white py-3 px-5">
                  Join the Movement
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </>
  );
}
