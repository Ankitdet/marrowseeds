"use client";

import { useState, type FormEvent } from "react";
import { SITE } from "@/data/site";

const FIELDS = [
  { name: "name", label: "Your Name", type: "text", required: true },
  { name: "email", label: "Your Email", type: "email", required: true },
  { name: "phone", label: "Your Phone", type: "tel" },
  { name: "project", label: "Your Project", type: "text" },
] as const;

const inputClass = "form-control bg-transparent border border-white";
const MAX_MESSAGE = 1000;

type Status = "idle" | "sending" | "success" | "error";

/** Contact form that submits in place (no page reload) and shows the result inline. */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [length, setLength] = useState(0);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    setStatus("sending");
    try {
      const res = await fetch(SITE.formEndpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setLength(0);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="form-result text-center text-white py-5 animated fadeIn" role="status">
        <i className="fa fa-check-circle fa-4x mb-3" />
        <h3 className="text-white">Thank you!</h3>
        <p className="mb-4">Your message has been sent. We will get back to you soon.</p>
        <button type="button" className="btn btn-light text-primary px-4 py-2" onClick={() => setStatus("idle")}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form action={SITE.formEndpoint} method="POST" onSubmit={onSubmit}>
      <div className="row g-3">
        {FIELDS.map((f) => (
          <div key={f.name} className="col-lg-12 col-xl-6">
            <div className="form-floating">
              <input
                type={f.type}
                className={inputClass}
                name={f.name}
                id={f.name}
                placeholder={f.label}
                required={"required" in f}
              />
              <label htmlFor={f.name}>{f.label}</label>
            </div>
          </div>
        ))}
        <div className="col-12">
          <div className="form-floating">
            <input type="text" className={inputClass} name="subject" id="subject" placeholder="Subject" />
            <label htmlFor="subject">Subject</label>
          </div>
        </div>
        <div className="col-12">
          <div className="form-floating">
            <textarea
              className={inputClass}
              name="message"
              id="message"
              placeholder="Leave a message here"
              style={{ height: 160 }}
              maxLength={MAX_MESSAGE}
              required
              onChange={(e) => setLength(e.target.value.length)}
            />
            <label htmlFor="message">Message</label>
          </div>
          <div className="text-end small text-white mt-1">
            {length}/{MAX_MESSAGE}
          </div>
        </div>
        {status === "error" && (
          <div className="col-12">
            <div className="form-result rounded p-3 text-white" role="alert">
              Sorry, the message could not be sent. Please try again or email us at{" "}
              <a href={`mailto:${SITE.email}`} className="text-white fw-bold">
                {SITE.email}
              </a>
              .
            </div>
          </div>
        )}
        <div className="col-12">
          <button type="submit" className="btn btn-light text-primary w-100 py-3" disabled={status === "sending"}>
            {status === "sending" ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />
                Sending…
              </>
            ) : (
              "Send Message"
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
