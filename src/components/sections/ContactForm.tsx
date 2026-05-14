"use client";

import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useId, useState, type FormEvent } from "react";
import { Check, Send } from "lucide-react";
import { cn } from "@/lib/utils";

interface ContactFormProps {
  topics: string[];
}

interface FieldProps {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  textarea?: boolean;
  rows?: number;
  autoComplete?: string;
}

function Field({
  id,
  label,
  type = "text",
  value,
  onChange,
  required,
  textarea,
  rows = 5,
  autoComplete,
}: FieldProps) {
  const [focused, setFocused] = useState(false);
  const filled = value.length > 0;
  const floating = focused || filled;

  const sharedProps = {
    id,
    name: id,
    value,
    required,
    autoComplete,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    onChange: (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => onChange(e.target.value),
    "aria-required": required,
    className: cn(
      "peer block w-full bg-transparent px-5 pt-7 pb-2.5 text-base text-ink outline-none transition-colors",
      "placeholder:text-transparent",
      textarea && "resize-none",
    ),
    placeholder: label,
  };

  return (
    <div
      className={cn(
        "glass relative overflow-hidden rounded-2xl transition-all duration-300",
        focused
          ? "shadow-[0_0_0_1px_rgba(15,15,15,0.18),0_0_40px_-20px_rgba(15,15,15,0.45)]"
          : "shadow-[0_0_0_1px_rgba(15,15,15,0.06)]",
      )}
    >
      <label
        htmlFor={id}
        className={cn(
          "pointer-events-none absolute left-5 z-10 origin-left text-ink/60 transition-all duration-200",
          floating ? "top-2 text-[11px] uppercase tracking-[0.18em]" : "top-5 text-base",
        )}
      >
        {label}
        {required && <span className="ml-0.5 text-zinc-700">*</span>}
      </label>

      {textarea ? (
        <textarea {...sharedProps} rows={rows} />
      ) : (
        <input {...sharedProps} type={type} />
      )}

      {/* Animated focus underline */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-x-5 bottom-0 h-px origin-left bg-gradient-to-r from-zinc-700 via-zinc-800 to-zinc-900 transition-transform duration-500",
          focused ? "scale-x-100" : "scale-x-0",
        )}
      />
    </div>
  );
}

export function ContactForm({ topics }: ContactFormProps) {
  const reduce = useReducedMotion();
  const formId = useId();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(topics[0] ?? "General inquiry");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status !== "idle") return;
    setStatus("sending");
    window.setTimeout(() => setStatus("sent"), 900);
  };

  return (
    <div
      className={cn(
        "glass-strong relative overflow-hidden rounded-3xl p-6 sm:p-10",
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-32 h-72 w-72 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(15,15,15,0.55), transparent 70%)",
        }}
      />

      <AnimatePresence mode="wait">
        {status === "sent" ? (
          <motion.div
            key="sent"
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex min-h-[420px] flex-col items-center justify-center text-center"
          >
            <motion.div
              initial={reduce ? false : { scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.05,
              }}
              className="glass-strong inline-flex size-20 items-center justify-center rounded-full text-zinc-700 shadow-[0_0_60px_-10px_rgba(15,15,15,0.7)]"
            >
              <Check className="size-9" strokeWidth={2.5} />
            </motion.div>
            <h3 className="mt-8 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Message sent.
            </h3>
            <p className="mt-3 max-w-md text-base text-ink/70">
              We&rsquo;ll route this to the right team and get back to you within
              two business days.
            </p>
            <button
              type="button"
              onClick={() => {
                setName("");
                setEmail("");
                setMessage("");
                setStatus("idle");
              }}
              data-cursor="hover"
              className="mt-8 text-sm font-medium uppercase tracking-[0.22em] text-ink/60 transition-colors hover:text-ink"
            >
              Send another →
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={false}
            onSubmit={handleSubmit}
            className="relative space-y-4"
            id={formId}
          >
            <div className="text-xs font-medium uppercase tracking-[0.22em] text-ink/50">
              New message
            </div>
            <h3 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Tell us what you&rsquo;re working on.
            </h3>

            <div className="grid gap-4 pt-4 sm:grid-cols-2">
              <Field
                id={`${formId}-name`}
                label="Your name"
                value={name}
                onChange={setName}
                required
                autoComplete="name"
              />
              <Field
                id={`${formId}-email`}
                label="Email"
                type="email"
                value={email}
                onChange={setEmail}
                required
                autoComplete="email"
              />
            </div>

            <div className="glass relative rounded-2xl">
              <label
                htmlFor={`${formId}-topic`}
                className="pointer-events-none absolute left-5 top-2 text-[11px] uppercase tracking-[0.18em] text-ink/60"
              >
                Topic
              </label>
              <select
                id={`${formId}-topic`}
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="block w-full appearance-none bg-transparent px-5 pt-7 pb-2.5 text-base text-ink outline-none"
              >
                {topics.map((t) => (
                  <option key={t} value={t} className="bg-canvas text-ink">
                    {t}
                  </option>
                ))}
              </select>
              <span
                aria-hidden
                className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-ink/50"
              >
                ▾
              </span>
            </div>

            <Field
              id={`${formId}-message`}
              label="Message"
              value={message}
              onChange={setMessage}
              required
              textarea
              rows={6}
            />

            <div className="flex flex-col items-start justify-between gap-4 pt-4 sm:flex-row sm:items-center">
              <p className="text-xs text-ink/50">
                We treat every message like it matters — because it does.
              </p>
              <button
                type="submit"
                data-cursor="hover"
                disabled={status === "sending"}
                className={cn(
                  "group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-ink px-6 py-3 text-sm font-semibold text-canvas transition-all duration-300 hover:scale-[1.02]",
                  status === "sending" && "cursor-wait opacity-80",
                )}
              >
                <span className="relative z-10 inline-flex items-center gap-2">
                  {status === "sending" ? (
                    <>
                      <span className="size-3 animate-pulse-slow rounded-full bg-canvas/60" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send message
                      <Send className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </span>
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
