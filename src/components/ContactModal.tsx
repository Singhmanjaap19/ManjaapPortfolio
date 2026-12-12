"use client";

import { useEffect, useState } from "react";
import { Check, CheckCircle2, Copy, Mail, Phone, Send, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SERVICE_OPTIONS = [
  "UI/UX Design",
  "Making a Website",
  "Website Testing",
  "Technical SEO",
];

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[1]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const mailSubject = encodeURIComponent(
    `Portfolio Inquiry (${service}) from ${name || "Visitor"}`
  );
  const plainDraft = `Hi Manjaap,\n\nName: ${name}\nEmail: ${email}\nService: ${service}\n\nProject Details:\n${message}`;
  const mailBody = encodeURIComponent(plainDraft);
  const mailtoHref = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setMessage("");
    setService(SERVICE_OPTIONS[1]);
    onClose();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(true);
    }
  };

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(plainDraft);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 1800);
    } catch {
      setCopiedDraft(true);
    }
  };

  return (
    <div
      className="modal is-open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div className="modal__backdrop" onClick={handleResetAndClose} />
      <div className="modal__panel contact-modal__panel">
        <button
          className="modal__close"
          type="button"
          aria-label="Close contact form"
          onClick={handleResetAndClose}
        >
          <X size={18} />
        </button>

        <span className="eyebrow">Start a Conversation</span>
        <h3 id="contact-modal-title" className="modal__title">
          Contact Manjaap Singh
        </h3>

        <div className="contact-modal__direct">
          <a href={`mailto:${PROFILE.email}`} className="contact-direct-pill">
            <Mail size={14} />
            <span>{PROFILE.email}</span>
          </a>
          <a
            href={`tel:${PROFILE.phone.replace(/[^+\d]/g, "")}`}
            className="contact-direct-pill"
          >
            <Phone size={14} />
            <span>{PROFILE.phone}</span>
          </a>
          
        </div>

        {submitted ? (
          <div className="contact-success">
            <div className="contact-success__head">
              <CheckCircle2 size={22} />
              <h4>Inquiry Ready to Send</h4>
            </div>
            <p className="contact-success__text">
              Thanks, <strong>{name}</strong>! Your message for{" "}
              <strong>{service}</strong> is formatted and ready. Open it in your
              email app or copy the draft directly.
            </p>
            <div className="contact-success__actions">
              <a href={mailtoHref} className="btn btn--primary btn--sm">
                <Mail size={15} style={{ marginRight: "0.45rem" }} />
                <span>Open in Email App</span>
              </a>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={handleCopyDraft}
              >
                {copiedDraft ? "Message Copied!" : "Copy Message"}
              </button>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => setSubmitted(false)}
              >
                Edit
              </button>
            </div>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form__row">
              <label className="contact-field">
                <span>Your Name</span>
                <input
                  type="text"
                  required
                  placeholder="e.g. Manjaap Singh"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>
              <label className="contact-field">
                <span>Email Address</span>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
            </div>

            <div className="contact-field">
              <span>Service / Topic</span>
              <div className="contact-service-pills">
                {SERVICE_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={`contact-service-pill ${
                      service === option ? "is-active" : ""
                    }`}
                    onClick={() => setService(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <label className="contact-field">
              <span>Project Details</span>
              <textarea
                rows={4}
                required
                placeholder="Tell me about your website, UI/UX, testing, or SEO requirements..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </label>

            <div className="contact-form__submit">
              <button type="submit" className="btn btn--primary">
                <Send size={15} style={{ marginRight: "0.45rem" }} />
                <span>Send Inquiry</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
