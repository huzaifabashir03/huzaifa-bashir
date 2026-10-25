"use client";

import { useEffect, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { Check, Clipboard, Github, Linkedin, Mail, Send } from "lucide-react";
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
      className="inline-flex items-center gap-2 rounded-md bg-emerald-400 px-5 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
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
    if (state.status !== "success") {
      return;
    }

    const timeout = window.setTimeout(() => setCopied(false), 4000);
    return () => window.clearTimeout(timeout);
  }, [state.status]);

  async function copyEmail() {
    await navigator.clipboard.writeText("huzaifabashir.dev@gmail.com");
    setCopied(true);
  }

  return (
    <section
      id="contact"
      className="scroll-mt-24 mx-auto w-full max-w-7xl px-6 lg:px-8"
    >
      <div className="border-t border-zinc-800/80 pt-20">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="font-mono text-sm text-sky-300">
              03 / Start a conversation
            </p>
            <h2 className="mt-4 max-w-lg text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
              Have a product challenge worth solving?
            </h2>
            <p className="mt-5 max-w-md text-base leading-7 text-zinc-400">
              Tell me what you are building, where it is stuck, or what should
              come next. I will reply with a considered next step.
            </p>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={copyEmail}
                className="group flex items-center gap-3 text-left text-sm text-zinc-300 transition-colors hover:text-emerald-300"
              >
                {copied ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Clipboard className="h-4 w-4" />
                )}
                <span>
                  {copied ? "Email copied" : "huzaifabashir.dev@gmail.com"}
                </span>
              </button>
              <div className="flex flex-wrap gap-5 text-sm text-zinc-400">
                <a
                  href="https://github.com/huzaifabashir03"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Huzaifa Bashir's GitHub profile"
                  className="inline-flex items-center gap-2 transition-colors hover:text-zinc-100"
                >
                  <Github className="h-4 w-4" /> GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/huzaifa-bashir/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Huzaifa Bashir's LinkedIn profile"
                  className="inline-flex items-center gap-2 transition-colors hover:text-sky-300"
                >
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
                <a
                  href="mailto:huzaifabashir.dev@gmail.com"
                  className="inline-flex items-center gap-2 transition-colors hover:text-emerald-300"
                >
                  <Mail className="h-4 w-4" /> Email
                </a>
              </div>
            </div>
          </div>

          <form
            action={formAction}
            className="space-y-5 border border-zinc-800 bg-zinc-950/70 p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="space-y-2 text-sm text-zinc-300">
                <span>Name</span>
                <input
                  name="name"
                  type="text"
                  required
                  maxLength={100}
                  autoComplete="name"
                  placeholder="Your name"
                  className="w-full border border-zinc-800 bg-zinc-900/70 px-3 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-emerald-400 focus:outline-none"
                />
              </label>
              <label className="space-y-2 text-sm text-zinc-300">
                <span>Email</span>
                <input
                  name="email"
                  type="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="w-full border border-zinc-800 bg-zinc-900/70 px-3 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-emerald-400 focus:outline-none"
                />
              </label>
            </div>
            <label className="block space-y-2 text-sm text-zinc-300">
              <span>Message</span>
              <textarea
                name="message"
                required
                maxLength={5000}
                rows={7}
                placeholder="Tell me a little about the project..."
                className="w-full resize-y border border-zinc-800 bg-zinc-900/70 px-3 py-3 text-sm leading-6 text-zinc-100 placeholder:text-zinc-600 focus:border-emerald-400 focus:outline-none"
              />
            </label>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p
                aria-live="polite"
                className={`text-sm ${state.status === "error" ? "text-rose-300" : "text-emerald-300"}`}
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
