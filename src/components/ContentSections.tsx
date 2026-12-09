import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import type { PageContent } from "@/data/pages";

/** Renders the stacked heading + text/list sections shared by About, Research and Ours pages. */
export function ContentSections({ page }: { page: PageContent }) {
  const textAlign = page.align === "center" ? "text-center" : "text-start";
  const single = page.sections.length === 1;

  return (
    <>
      {page.sections.map((section, i) => (
        <div
          key={section.heading}
          className={`container-fluid py-5 ${single || i % 2 === 1 ? "bg-light" : ""}`}
        >
          <div className="container py-5">
            <div className="row justify-content-center">
              <Reveal animation="fadeIn" delay="0.2s" className="col-lg-10">
                <SectionTitle>&nbsp;&nbsp;&nbsp;{section.heading}</SectionTitle>
                {section.paragraphs?.map((text) => (
                  <p key={text} className={`fs-5 ${textAlign} mx-auto`}>
                    {section.emphasis ? <strong>{text}</strong> : text}
                  </p>
                ))}
                {section.list && (
                  <ul className="fs-5 text-start">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </Reveal>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
