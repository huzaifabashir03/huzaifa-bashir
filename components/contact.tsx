"use client";

import { useEffect, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import {
  BriefcaseBusiness,
  Check,
  Clipboard,
  Github,
  Link2,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { sendEmail } from "@/app/actions/send-email";

type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
};

const initialState: ContactState = {
  status: "idle",
  message: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center gap-2 bg-[#3155f5] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#2444cc] disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Sending..." : "Send message"}
      <Send className="h-4 w-4" />
    </button>
  );
}

export function Contact() {
  const [state, formAction] = useFormState(sendEmail, initialState);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) {
      return;
    }

    const timeout = window.setTimeout(() => setCopied(false), 2400);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("huzaifabashir444@gmail.com");
      setCopied(true);
    } catch {
      window.location.href = "mailto:huzaifabashir444@gmail.com";
    }
  }

  return (
    <section
      id="contact"
      className="scroll-mt-24 mx-auto w-full max-w-7xl px-6 lg:px-8"
    >
      <div className="border-t border-black/10 pt-16">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#3155f5]">
              04 / Start a conversation
            </p>
            <h2 className="font-display mt-4 max-w-lg text-4xl leading-[1.02] sm:text-6xl">
              Have a product challenge worth solving?
            </h2>
            <p className="mt-5 max-w-md text-base leading-7 text-black/55">
              Tell me what you are building, where it is stuck, or what should
              come next. I will reply with a considered next step.
            </p>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={copyEmail}
                className="group flex items-center gap-3 text-left text-sm font-medium text-black/70 transition-colors hover:text-[#3155f5]"
              >
                {copied ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Clipboard className="h-4 w-4" />
                )}
                <span>
                  {copied ? "Email copied" : "huzaifabashir444@gmail.com"}
                </span>
              </button>
              <div className="flex flex-wrap gap-5 text-sm text-black/55">
                <a
                  href="https://github.com/huzaifabashir03"
                  target="_blank"
                  rel="me noopener noreferrer"
                  title="Huzaifa Bashir on GitHub (@huzaifabashir03)"
                  aria-label="Huzaifa Bashir on GitHub (@huzaifabashir03)"
                  className="inline-flex items-center gap-2 transition-colors hover:text-black"
                >
                  <Github className="h-4 w-4" /> GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/huzaifabashir03/"
                  target="_blank"
                  rel="me noopener noreferrer"
                  title="Huzaifa Bashir on LinkedIn"
                  aria-label="Huzaifa Bashir on LinkedIn"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#3155f5]"
                >
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
                <a
                  href="https://www.upwork.com/freelancers/~01c623629605bb44cc"
                  target="_blank"
                  rel="me noopener noreferrer"
                  title="Huzaifa Bashir on Upwork"
                  aria-label="Huzaifa Bashir on Upwork"
                  className="inline-flex items-center gap-2 transition-colors hover:text-black"
                >
                  <BriefcaseBusiness className="h-4 w-4" /> Upwork
                </a>
                <a
                  href="https://linktr.ee/huzaifabashir03"
                  target="_blank"
                  rel="me noopener noreferrer"
                  title="Huzaifa Bashir on Linktree (@huzaifabashir03)"
                  aria-label="Huzaifa Bashir on Linktree (@huzaifabashir03)"
                  className="inline-flex items-center gap-2 transition-colors hover:text-black"
                >
                  <Link2 className="h-4 w-4" /> Linktree
                </a>
                <a
                  href="mailto:huzaifabashir444@gmail.com"
                  title="Email Huzaifa Bashir"
                  aria-label="Email Huzaifa Bashir"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#3155f5]"
                >
                  <Mail className="h-4 w-4" /> Email
                </a>
              </div>
            </div>
          </div>

          <form
            action={formAction}
            className="space-y-5 border border-black/15 bg-[#f9f8f3] p-5 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="space-y-2 text-sm text-black/70">
                <span>Name</span>
                <input
                  name="name"
                  type="text"
                  required
                  maxLength={100}
                  autoComplete="name"
                  placeholder="Your name"
                  className="w-full border border-black/15 bg-white px-3 py-3 text-sm text-black placeholder:text-black/35 focus:border-[#3155f5] focus:outline-none"
                />
              </label>
              <label className="space-y-2 text-sm text-black/70">
                <span>Email</span>
                <input
                  name="email"
                  type="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="w-full border border-black/15 bg-white px-3 py-3 text-sm text-black placeholder:text-black/55 focus:border-[#3155f5] focus:outline-none"
                />
              </label>
            </div>
            <label className="block space-y-2 text-sm text-black/70">
              <span>Message</span>
              <textarea
                name="message"
                required
                maxLength={5000}
                rows={7}
                placeholder="Tell me a little about the project..."
                className="w-full resize-y border border-black/15 bg-white px-3 py-3 text-sm leading-6 text-black placeholder:text-black/55 focus:border-[#3155f5] focus:outline-none"
              />
            </label>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p
                aria-live="polite"
                className={`text-sm ${state.status === "error" ? "text-red-600" : "text-[#3155f5]"}`}
              >
                {state.message}
              </p>
              <SubmitButton />
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
