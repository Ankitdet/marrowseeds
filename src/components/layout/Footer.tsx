import Link from "@/components/ui/Link";
import { FOOTER_LINKS, SITE } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";

export function Footer() {
  return (
    <>
      <Reveal animation="fadeIn" delay="0.2s" className="container-fluid footer py-5">
        <div className="container py-5">
          <div className="row g-5">
            <div className="col-md-6 col-lg-6 col-xl-3">
              <div className="footer-item d-flex flex-column">
                <h4 className="text-white mb-4">{SITE.name}</h4>
                <p>{SITE.address}</p>
              </div>
            </div>
            <div className="col-md-6 col-lg-6 col-xl-3">
              <div className="footer-item d-flex flex-column">
                <h4 className="mb-4 text-white">Quick Links</h4>
                {FOOTER_LINKS.map((link) => (
                  <Link key={link.label} href={link.href}>
                    <i className="fas fa-angle-right me-2" /> {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="col-md-6 col-lg-6 col-xl-3">
              <div className="footer-item d-flex flex-column">
                <h4 className="mb-4 text-white">Contact Info</h4>
                <a>
                  <i className="fas fa-map-marker-alt me-2" />
                  India
                </a>
                <a href={`mailto:${SITE.email}`}>
                  <i className="fas fa-envelope me-2" />
                  {SITE.email}
                </a>
                <a href={`tel:${SITE.phone.replace(/-/g, "")}`}>
                  <i className="fas fa-phone me-2" /> {SITE.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
      <div className="container-fluid copyright py-4">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-md-6 text-center text-md-start mb-md-0">
              <span className="text-white">
                <a href={`${SITE.url}/`}>
                  <i className="fas fa-copyright text-light me-2" />
                  {SITE.shortName}
                </a>{" "}
                All rights reserved.
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
