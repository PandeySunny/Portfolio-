"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Github, Linkedin, Mail, Send } from "lucide-react";
import { CONTACT_CONTENT, SITE_CONFIG } from "@/data/content";
import { Reveal } from "@/components/motion/Reveal";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact() {
  const reducedMotion = useReducedMotionSafe();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [roleContext, setRoleContext] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverNote, setServerNote] = useState("");

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      next.message = "Share at least 10 characters about the role or project.";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setStatus("submitting");
    setServerNote("");

    try {
      if (CONTACT_CONTENT.formspreeEndpoint) {
        const res = await fetch(CONTACT_CONTENT.formspreeEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, roleContext, message }),
        });
        if (!res.ok) throw new Error("Submission failed.");
        setStatus("success");
        setServerNote("Message sent! I'll reply shortly.");
      } else {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, roleContext, message }),
        });
        const data = (await res.json()) as {
          ok?: boolean;
          message?: string;
          error?: string;
        };
        if (!res.ok) throw new Error(data.error || "Unable to send message.");
        setStatus("success");
        setServerNote(data.message || "Message received.");
      }
      setName("");
      setEmail("");
      setRoleContext("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setServerNote(
        err instanceof Error
          ? err.message
          : `Unable to send. Email ${SITE_CONFIG.email} directly.`
      );
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-border bg-surface py-10 transition-colors duration-200 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-container px-6">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial statement + direct email/links */}
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              {CONTACT_CONTENT.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.06] tracking-tight text-ink sm:text-5xl">
              Let&apos;s build something people{" "}
              <em className="italic text-accent">actually</em> use.
            </h2>
            <p className="mt-4 max-w-[56ch] text-base leading-[1.6] text-muted">
              {CONTACT_CONTENT.subtext}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-accent px-5 text-sm font-medium text-white transition-colors duration-200 hover:bg-accent-hover dark:text-[#0B0D12]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{SITE_CONFIG.email}</span>
              </a>

              <div className="flex items-center gap-2.5">
                <a
                  href={SITE_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-bg px-4 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={SITE_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-bg px-4 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right contact form (preview mode with animated validation) */}
          <Reveal delay={0.06} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-panel border border-border bg-bg p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase tracking-wider text-muted"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder="Priya Sharma"
                    className="mt-2 w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
                  />
                  <AnimatePresence>
                    {errors.name && (
                      <motion.p
                        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-accent"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs uppercase tracking-wider text-muted"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    placeholder="founder@company.com"
                    className="mt-2 w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
                  />
                  <AnimatePresence>
                    {errors.email && (
                      <motion.p
                        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-accent"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-role"
                  className="block font-mono text-xs uppercase tracking-wider text-muted"
                >
                  Role or project focus (optional)
                </label>
                <input
                  id="contact-role"
                  name="roleContext"
                  type="text"
                  value={roleContext}
                  onChange={(e) => setRoleContext(e.target.value)}
                  placeholder="AI Engineer / Voice Agent / RAG Automation"
                  className="mt-2 w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs uppercase tracking-wider text-muted"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                  }}
                  placeholder="Tell me about the role, workflow, or timeline..."
                  className="mt-2 w-full resize-none rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
                />
                <AnimatePresence>
                  {errors.message && (
                    <motion.p
                      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-accent"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-accent px-5 text-sm font-medium text-white transition-colors duration-200 hover:bg-accent-hover disabled:opacity-50 dark:text-[#0B0D12]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {status === "submitting" ? "Sending..." : "Send message"}
                  </span>
                </button>

                <AnimatePresence mode="wait">
                  {status === "success" && (
                    <motion.div
                      role="status"
                      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 text-xs text-ink"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                      <span>{serverNote}</span>
                    </motion.div>
                  )}
                  {status === "error" && (
                    <motion.div
                      role="alert"
                      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 text-xs text-accent"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{serverNote}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
