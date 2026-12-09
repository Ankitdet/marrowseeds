import Link from "@/components/ui/Link";
import { PageBanner } from "@/components/ui/PageBanner";

export default function NotFound() {
  return (
    <>
      <PageBanner title="Page not found" />
      <div className="container py-5 text-center">
        <p className="fs-5">The page you are looking for does not exist.</p>
        <Link href="/" className="btn btn-primary rounded-pill text-white py-2 px-4">
          Back to Home
        </Link>
      </div>
    </>
  );
}
