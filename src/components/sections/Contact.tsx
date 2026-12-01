"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  AlertCircle,
} from "lucide-react";
import { CONTACT_CONTENT, SITE_CONFIG } from "@/data/content";
import { MagneticButton } from "@/components/ui/MagneticButton";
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
      next.message = "Share at least a short sentence about what you're building or hiring for.";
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
      // Support either Formspree (client) or built-in /api/contact (Resend)
      if (CONTACT_CONTENT.formspreeEndpoint) {
        const res = await fetch(CONTACT_CONTENT.formspreeEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, roleContext, message }),
        });
        if (!res.ok) throw new Error("Formspree submission failed.");
        setStatus("success");
        setServerNote("Message sent! I'll reply shortly.");
      } else {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, roleContext, message }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Unable to send message.");
        setStatus("success");
        setServerNote(data.message || "Message received! Thank you for reaching out.");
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
          : "Something went wrong. Please email pandeysunny7087@gmail.com directly."
      );
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 h-[420px] w-[700px] -translate-x-1/2 rounded-full bg-violet-accent/15 blur-[160px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: reducedMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl"
        >
          <p className="font-mono text-xs tracking-[0.2em] text-cyan-accent">
            {CONTACT_CONTENT.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-4xl font-bold leading-[1.06] tracking-tight text-text-primary sm:text-6xl">
            Let&apos;s build something{" "}
            <span className="text-gradient-signature">people actually use.</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-text-secondary sm:text-lg">
            {CONTACT_CONTENT.subtext}
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            <div className="glass-panel rounded-2xl p-6">
              <div className="flex items-center gap-2.5 font-mono text-xs text-amber-accent">
                <MapPin className="h-4 w-4" />
                <span>{SITE_CONFIG.availability}</span>
              </div>

              <div className="mt-6 space-y-4">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-[#05060A]/70 p-3.5 transition-colors hover:border-cyan-accent/50"
                >
                  <Mail className="h-4 w-4 text-cyan-accent" />
                  <div>
                    <span className="block font-mono text-[10px] uppercase text-text-secondary">
                      Email
                    </span>
                    <span className="text-sm font-medium text-text-primary">
                      {SITE_CONFIG.email}
                    </span>
                  </div>
                </a>

                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-[#05060A]/70 p-3.5 transition-colors hover:border-violet-accent/50"
                >
                  <Phone className="h-4 w-4 text-violet-accent" />
                  <div>
                    <span className="block font-mono text-[10px] uppercase text-text-secondary">
                      Phone
                    </span>
                    <span className="text-sm font-medium text-text-primary">
                      {SITE_CONFIG.phone}
                    </span>
                  </div>
                </a>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <a
                    href={SITE_CONFIG.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs font-medium text-text-primary transition-colors hover:border-cyan-accent/50 hover:bg-white/[0.06]"
                  >
                    <Linkedin className="h-4 w-4 text-cyan-accent" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href={SITE_CONFIG.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs font-medium text-text-primary transition-colors hover:border-violet-accent/50 hover:bg-white/[0.06]"
                  >
                    <Github className="h-4 w-4 text-violet-accent" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form with Animated Validation */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-2xl p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs text-text-secondary"
                  >
                    Your name *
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
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#05060A]/80 px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-cyan-accent focus:outline-none"
                  />
                  <AnimatePresence>
                    {errors.name && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-amber-accent"
                      >
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>{errors.name}</span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs text-text-secondary"
                  >
                    Email address *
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
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#05060A]/80 px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-cyan-accent focus:outline-none"
                  />
                  <AnimatePresence>
                    {errors.email && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-amber-accent"
                      >
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>{errors.email}</span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-role"
                  className="block font-mono text-xs text-text-secondary"
                >
                  Role or project focus (optional)
                </label>
                <input
                  id="contact-role"
                  name="roleContext"
                  type="text"
                  value={roleContext}
                  onChange={(e) => setRoleContext(e.target.value)}
                  placeholder="AI Engineer role / Voice Agent build / RAG automation"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#05060A]/80 px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-cyan-accent focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs text-text-secondary"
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
                  placeholder="Tell me about the team, problem, or timeline..."
                  className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-[#05060A]/80 px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-cyan-accent focus:outline-none"
                />
                <AnimatePresence>
                  {errors.message && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-amber-accent"
                    >
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{errors.message}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <MagneticButton
                  type="submit"
                  variant="primary"
                  disabled={status === "submitting"}
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {status === "submitting" ? "Sending..." : "Send message"}
                  </span>
                </MagneticButton>

                <AnimatePresence mode="wait">
                  {status === "success" && (
                    <motion.div
                      role="status"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 text-xs text-cyan-accent"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>{serverNote}</span>
                    </motion.div>
                  )}
                  {status === "error" && (
                    <motion.div
                      role="alert"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 text-xs text-amber-accent"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{serverNote}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
