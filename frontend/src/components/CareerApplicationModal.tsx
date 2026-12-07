"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowUpRight, FileText, X } from "lucide-react";

type CareerApplicationModalProps = {
  open: boolean;
  onClose: () => void;
};

const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export default function CareerApplicationModal({ open, onClose }: CareerApplicationModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [resumeName, setResumeName] = useState("");

  useEffect(() => {
    if (!open) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>("input")?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !submitting) onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [open, onClose, submitting]);

  async function submitApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const form = event.currentTarget;
    setSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch(`${apiUrl}/api/career-applications`, {
        method: "POST",
        body: new FormData(form),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || "Your application could not be submitted.");

      form.reset();
      setResumeName("");
      setStatus({ type: "success", message: "Application received. Thank you for your interest in joining our team." });
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Your application could not be submitted. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  if (!open) return null;

  return (
    <div
      className="career-modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !submitting) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="career-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="career-modal-title"
        aria-describedby="career-modal-description"
      >
        <div className="career-modal-header">
          <div>
            <span className="form-eyebrow"><span className="caption-pulse" /> CAREERS AT SHREEPAD INFOTECH</span>
            <h2 id="career-modal-title">Let’s build <span className="serif-word">what’s next.</span></h2>
            <p id="career-modal-description">Tell us a little about yourself and attach your resume.</p>
          </div>
          <button className="career-modal-close" type="button" onClick={onClose} aria-label="Close application form" disabled={submitting}>
            <X size={19} />
          </button>
        </div>

        <form className="career-form" onSubmit={submitApplication}>
          <div className="career-form-grid">
            <label>
              <span>Full name *</span>
              <input name="name" autoComplete="name" maxLength={100} required />
            </label>
            <label>
              <span>Email address *</span>
              <input name="email" type="email" autoComplete="email" maxLength={254} required />
            </label>
            <label>
              <span>Phone number *</span>
              <input name="phone" type="tel" autoComplete="tel" maxLength={30} required />
            </label>
            <label>
              <span>Role you’re interested in *</span>
              <input name="position" maxLength={100} required />
            </label>
            <label className="career-form-full">
              <span>Brief introduction <small>(optional)</small></span>
              <textarea name="message" rows={3} maxLength={1000} placeholder="Share your experience or what you’d like to work on." />
            </label>
            <label className="career-form-full">
              <span>Resume * <small>PDF, DOC, or DOCX · up to 5 MB</small></span>
              <span className="career-file-control">
                <FileText size={17} aria-hidden="true" />
                <span>{resumeName || "Choose a resume file"}</span>
                <input
                  name="resume"
                  type="file"
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  required
                  onChange={(event) => setResumeName(event.currentTarget.files?.[0]?.name || "")}
                />
              </span>
            </label>
          </div>

          <div className="career-submit-row">
            <button className="button button-lime" type="submit" disabled={submitting}>
              {submitting ? "Submitting…" : "Submit application"} <ArrowUpRight size={16} />
            </button>
            <span>Your details and resume will be submitted for review.</span>
          </div>
          {status && <p className={`career-form-status ${status.type}`} role="status">{status.message}</p>}
        </form>
      </div>
    </div>
  );
}
