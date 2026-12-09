import { Navbar } from "./Navbar";

/** Thin dark strip + navbar. The navbar overlays whatever follows it on large screens. */
export function Header() {
  return (
    <>
      <div className="container-fluid bg-dark px-5 d-none d-lg-block">
        <div className="row gx-0 align-items-center" style={{ height: 5 }} />
      </div>
      <div className="container-fluid position-relative p-0">
        <Navbar />
      </div>
    </>
  );
}
