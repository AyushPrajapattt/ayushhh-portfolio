"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { site } from "@/data/projects";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "mailto" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!consent || status === "submitting") return;

    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        mode?: "sent" | "mailto";
        mailtoUrl?: string;
        message?: string;
        error?: string;
      };

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Please check your inputs and try again.");
        return;
      }

      if (data.mode === "sent") {
        setStatus("success");
        setFeedback(data.message || "Message sent directly!");
        setName("");
        setEmail("");
        setMessage("");
        setConsent(false);
      } else if (data.mode === "mailto" && data.mailtoUrl) {
        setStatus("mailto");
        setFeedback(
          data.message || "Opening your email client with the pre-filled message."
        );
        window.location.href = data.mailtoUrl;
      }
    } catch {
      setStatus("error");
      setFeedback("Network error. You can reach me directly at " + site.email);
    }
  };

  const links = [
    { label: "GITHUB", value: site.githubHandle, href: site.github },
    { label: "LINKEDIN", value: site.linkedinHandle, href: site.linkedin },
    { label: "EMAIL", value: site.email, href: `mailto:${site.email}` },
    { label: "PORTFOLIO", value: "ayushprajapattt.github.io/Portfolio", href: site.portfolio },
  ];

  const isDisabled = !consent || status === "submitting";

  return (
    <section id="contact" className="dark-section overflow-hidden pb-[120px] pt-[120px]">
      {/* Giant background ghost typography */}
      <p
        aria-hidden="true"
        className="ghost-word absolute left-1/2 top-[38px] -translate-x-1/2 whitespace-nowrap"
      >
        CONTACT
      </p>

      <div className="wrap relative z-10">
        <p className="section-label mono">// GET IN TOUCH</p>
        <h2 className="section-heading">
          Let&apos;s build something <em>remarkable</em>
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          {/* Left column: Intro + direct channels */}
          <div>
            <p className="max-w-[430px] text-[16px] leading-[1.7] text-[#a1a1aa]">
              Have a role, internship, AI project, or open-source collaboration in mind?
              Ayush reads every message. Based in{" "}
              <span className="text-zinc-200">{site.location}</span>.
            </p>

            <div className="mt-10 border-t border-white/[0.09]">
              {links.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex items-center justify-between gap-4 border-b border-white/[0.09] py-[18px] transition-colors hover:border-white/25"
                >
                  <span className="mono text-[11px] font-medium tracking-[0.18em] text-[#8b8b95]">
                    {item.label}
                  </span>
                  <span className="inline-flex min-w-0 items-center gap-1.5 text-[14.5px] font-medium text-white">
                    <span className="truncate">{item.value}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Right column: Form + Live JSON payload preview */}
          <form onSubmit={handleSubmit} className="grid gap-3.5" noValidate>
            <div>
              <label
                htmlFor="contact-name"
                className="mono mb-2 block text-[11px] font-medium tracking-[0.16em] text-[#8b8b95]"
              >
                NAME
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-[14px] border border-white/[0.09] bg-white/[0.03] px-4 py-[15px] text-[15px] text-white outline-none transition-colors placeholder:text-zinc-500 focus:border-white/35 focus:bg-white/[0.06]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mono mb-2 block text-[11px] font-medium tracking-[0.16em] text-[#8b8b95]"
              >
                EMAIL
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-[14px] border border-white/[0.09] bg-white/[0.03] px-4 py-[15px] text-[15px] text-white outline-none transition-colors placeholder:text-zinc-500 focus:border-white/35 focus:bg-white/[0.06]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mono mb-2 block text-[11px] font-medium tracking-[0.16em] text-[#8b8b95]"
              >
                MESSAGE
              </label>
              <textarea
                id="contact-message"
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role or project"
                className="w-full resize-none rounded-[14px] border border-white/[0.09] bg-white/[0.03] px-4 py-[15px] text-[15px] text-white outline-none transition-colors placeholder:text-zinc-500 focus:border-white/35 focus:bg-white/[0.06]"
              />
            </div>

            {/* Live syntax-highlighted JSON payload preview */}
            <pre
              aria-live="polite"
              className="overflow-x-auto rounded-[16px] border border-white/[0.09] bg-[#050506] p-5 text-[13px] leading-[1.7]"
              style={{ fontFamily: "var(--font-geist-mono), monospace" }}
            >
              <span className="text-[#4b4b55]">{"// payload_preview.json\n"}</span>
              {"{\n  "}
              <span className="text-[#c4b5fd]">to</span>
              {": "}
              <span className="text-[#86efac]">&quot;AYUSH&quot;</span>
              {",\n  "}
              <span className="text-[#c4b5fd]">sender</span>
              {": "}
              {name.trim() ? (
                <span className="text-[#86efac]">{JSON.stringify(name.trim())}</span>
              ) : (
                <span className="text-[#4b4b55]">[Awaiting name]</span>
              )}
              {",\n  "}
              <span className="text-[#c4b5fd]">email</span>
              {": "}
              {email.trim() ? (
                <span className="text-[#86efac]">{JSON.stringify(email.trim())}</span>
              ) : (
                <span className="text-[#4b4b55]">[Awaiting email]</span>
              )}
              {",\n  "}
              <span className="text-[#c4b5fd]">message</span>
              {": "}
              {message.trim() ? (
                <span className="text-[#86efac]">
                  {JSON.stringify(
                    message.trim().length > 64
                      ? `${message.trim().slice(0, 64)}...`
                      : message.trim()
                  )}
                </span>
              ) : (
                <span className="text-[#4b4b55]">[Awaiting message]</span>
              )}
              {"\n}"}
            </pre>

            {/* Consent Checkbox */}
            <label className="mt-1 flex cursor-pointer items-start gap-2.5 text-[13px] text-[#a1a1aa]">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-white"
              />
              <span>
                I consent to sending this message via the configured email service or my
                default email app.
              </span>
            </label>

            {/* Status Feedback */}
            {feedback && (
              <div
                role="status"
                className={`flex items-start gap-2.5 rounded-2xl border px-4 py-3 text-[13.5px] ${
                  status === "error"
                    ? "border-red-500/30 bg-red-500/10 text-red-200"
                    : "border-[#3ddc84]/30 bg-[#3ddc84]/10 text-[#a7f3d0]"
                }`}
              >
                {status === "error" ? (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <span>{feedback}</span>
              </div>
            )}

            {/* Submit Pill Button */}
            <button
              type="submit"
              disabled={isDisabled}
              className="mt-1 inline-flex h-[54px] items-center justify-center gap-2 rounded-full bg-white text-[15px] font-semibold text-[#0d0d0f] transition-all duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:translate-y-0"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <span>Send message</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
