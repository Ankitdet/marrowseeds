import Link from "./Link";
import { Reveal } from "./Reveal";

type PageBannerProps = {
  title: string;
  /** Breadcrumb labels between "Home" and the current page (not linked). */
  trail?: string[];
};

export function PageBanner({ title, trail = [] }: PageBannerProps) {
  return (
    <div className="container-fluid bg-breadcrumb">
      <div className="container text-center py-5" style={{ maxWidth: 900 }}>
        <Reveal animation="fadeInDown" delay="0.1s">
          <h1 className="text-white display-3 mb-4">{title}</h1>
        </Reveal>
        <Reveal animation="fadeInDown" delay="0.3s">
          <ol className="breadcrumb justify-content-center mb-0">
            <li className="breadcrumb-item">
              <Link href="/">Home</Link>
            </li>
            {trail.map((label) => (
              <li key={label} className="breadcrumb-item">
                <span className="text-white">{label}</span>
              </li>
            ))}
            <li className="breadcrumb-item active text-primary">{title}</li>
          </ol>
        </Reveal>
      </div>
    </div>
  );
}
