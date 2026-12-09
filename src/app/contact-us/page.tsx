import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageBanner } from "@/components/ui/PageBanner";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Marrow Seeds LLP, Kudasan, Gandhinagar, Gujarat.",
};

const INFO = [
  { icon: "fa-map-marker-alt", title: "Address", value: SITE.address },
  { icon: "fa-phone-alt", title: "Mobile", value: SITE.phone, href: `tel:${SITE.phone.replace(/[^\d+]/g, "")}` },
  { icon: "fa-envelope-open", title: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
];

export default function ContactPage() {
  return (
    <>
      <PageBanner title="Contact Us" />
      <div className="container-fluid contact py-5">
        <div className="container py-5">
          <div className="row g-4 align-items-center">
            <Reveal animation="fadeInLeft" delay="0.1s" className="col-lg-5 col-xl-5 contact-form">
              <h2 className="display-5 text-white mb-2">Get in Touch</h2>
              <ContactForm />
            </Reveal>

            <Reveal className="col-lg-2 col-xl-2" delay="0.5s">
              {INFO.map((item, i) => (
                <div
                  key={item.title}
                  className={`d-flex flex-column align-items-center text-center ${i < INFO.length - 1 ? "mb-4" : ""}`}
                >
                  <div
                    className="bg-white d-flex align-items-center justify-content-center mb-3"
                    style={{ width: 90, height: 90, borderRadius: 50 }}
                  >
                    <i className={`fa ${item.icon} fa-2x text-primary`} />
                  </div>
                  <h4 className="text-dark">{item.title}</h4>
                  <p className="mb-0 text-white">
                    {"href" in item ? (
                      <a href={item.href} className="contact-link">
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </p>
                </div>
              ))}
            </Reveal>

            <Reveal animation="fadeInRight" delay="0.3s" className="col-lg-5 col-xl-5">
              <iframe
                title="Marrow Seeds LLP location"
                className="rounded w-100"
                style={{ height: 500 }}
                src={SITE.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Reveal>
          </div>
        </div>
      </div>
    </>
  );
}
