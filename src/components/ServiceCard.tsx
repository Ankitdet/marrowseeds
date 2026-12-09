import Image from "next/image";
import Link from "@/components/ui/Link";
import { Reveal } from "@/components/ui/Reveal";
import type { NavLink } from "@/data/site";

type ServiceCardProps = {
  title: string;
  image: string;
  links: NavLink[];
};

/** Image card with one or more pill buttons, used for the home-page sections. */
export function ServiceCard({ title, image, links }: ServiceCardProps) {
  return (
    <Reveal className="col-md-6 col-lg-4 col-xl-4" delay="0.3s">
      <div className="service-item rounded">
        <div className="service-img rounded-top">
          <Image src={image} alt={title} width={900} height={600} className="img-fluid rounded-top w-100" />
        </div>
        <div className="service-content rounded-bottom bg-light p-4">
          <div className="service-content-inner">
            <h5 className="mb-4">{title}</h5>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="btn btn-primary rounded-pill text-white py-2 px-4 mb-2 me-1"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
