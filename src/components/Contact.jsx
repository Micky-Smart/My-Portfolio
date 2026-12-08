import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Send,
  Copy,
  Check,
  AlertCircle,
  ExternalLink,
  MessageSquare,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";

const INITIAL_FORM = {
  fullName: "",
  email: "",
  subject: "",
  message: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateContactForm(values) {
  const errors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }
  if (!values.email.trim() || !EMAIL_REGEX.test(values.email.trim())) {
    errors.email = "Please provide a valid email address.";
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = "Please enter a brief subject (at least 3 characters).";
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = "Please enter a message of at least 10 characters.";
  }

  return errors;
}

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState("idle"); // idle | submitting | prepared | sent | error
  const [submitFeedback, setSubmitFeedback] = useState("");
  const [copiedField, setCopiedField] = useState(null);
  const [preparedPayload, setPreparedPayload] = useState(null);

  const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT;

  const handleCopy = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setCopiedField(null);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitState !== "idle") {
      setSubmitState("idle");
      setSubmitFeedback("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateContactForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState("error");
      setSubmitFeedback("Please correct the highlighted fields before continuing.");
      return;
    }

    const cleanData = {
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    };

    if (contactEndpoint) {
      setSubmitState("submitting");
      try {
        const res = await fetch(contactEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(cleanData),
        });

        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }

        setSubmitState("sent");
        setSubmitFeedback("Your message has been delivered. Thank you for reaching out.");
        setFormData(INITIAL_FORM);
        setPreparedPayload(null);
      } catch {
        setSubmitState("error");
        setSubmitFeedback(
          `Unable to reach the configured contact endpoint. You can send directly to ${PERSONAL_INFO.email}.`
        );
      }
      return;
    }

    // No automated backend email service is configured: honestly prepare the validated message
    setPreparedPayload(cleanData);
    setSubmitState("prepared");
    setSubmitFeedback(
      "Your message passed validation. Because this static site does not have an automated email backend configured yet, choose how you would like to send it below."
    );
  };

  const buildMailtoHref = () => {
    if (!preparedPayload) return `mailto:${PERSONAL_INFO.email}`;
    const subject = encodeURIComponent(`[Portfolio] ${preparedPayload.subject}`);
    const body = encodeURIComponent(
      `Name: ${preparedPayload.fullName}\nEmail: ${preparedPayload.email}\n\n${preparedPayload.message}`
    );
    return `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  const buildWhatsAppHref = () => {
    if (!preparedPayload) return `https://wa.me/2349130969981`;
    const text = encodeURIComponent(
      `Hello Michael, I'm ${preparedPayload.fullName} (${preparedPayload.email}).\n\nSubject: ${preparedPayload.subject}\n\n${preparedPayload.message}`
    );
    return `https://wa.me/2349130969981?text=${text}`;
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Have a Project in Mind?"
          subtitle="Let's collaborate and turn your ideas into something meaningful."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Details & Socials */}
          <div className="lg:col-span-5 space-y-5">
            <Reveal delay={0.05} className="space-y-4">
              {/* Email */}
              <div className="group p-4 sm:p-5 rounded-2xl border border-white/[0.08] bg-[#0b0d14] hover:border-blue-500/35 transition-all duration-300 flex items-center justify-between gap-4">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-4 min-w-0 focus:outline-none"
                >
                  <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                      Email
                    </p>
                    <p className="text-sm sm:text-base font-medium text-zinc-100 truncate group-hover:text-blue-300 transition-colors">
                      {PERSONAL_INFO.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PERSONAL_INFO.email, "email")}
                  aria-label="Copy email address"
                  className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  {copiedField === "email" ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="group p-4 sm:p-5 rounded-2xl border border-white/[0.08] bg-[#0b0d14] hover:border-violet-500/35 transition-all duration-300 flex items-center justify-between gap-4">
                <a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  className="flex items-center gap-4 min-w-0 focus:outline-none"
                >
                  <div className="w-11 h-11 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                      Phone
                    </p>
                    <p className="text-sm sm:text-base font-medium text-zinc-100 group-hover:text-violet-300 transition-colors">
                      {PERSONAL_INFO.phoneDisplay}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PERSONAL_INFO.phone, "phone")}
                  aria-label="Copy phone number"
                  className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  {copiedField === "phone" ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Location */}
              <div className="p-4 sm:p-5 rounded-2xl border border-white/[0.08] bg-[#0b0d14] flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.09] flex items-center justify-center text-zinc-300 shrink-0">
                  <MapPin className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                    Location
                  </p>
                  <p className="text-sm sm:text-base font-medium text-zinc-100">
                    {PERSONAL_INFO.location} — Open to remote opportunities
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Social Profiles */}
            <Reveal delay={0.12}>
              <div className="p-6 rounded-2xl border border-white/[0.08] bg-white/[0.02]">
                <p className="text-xs font-mono uppercase tracking-[0.18em] text-zinc-500 mb-4">
                  Connect Online
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={PERSONAL_INFO.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-4 py-3 rounded-xl border border-white/[0.08] bg-[#0b0d14] hover:border-white/[0.2] hover:bg-white/[0.04] text-sm font-medium text-zinc-200 transition-all"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Github className="w-4 h-4 text-zinc-300" />
                      GitHub
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
                  </a>

                  <a
                    href={PERSONAL_INFO.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-4 py-3 rounded-xl border border-white/[0.08] bg-[#0b0d14] hover:border-blue-500/35 hover:bg-blue-500/[0.06] text-sm font-medium text-zinc-200 transition-all"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Linkedin className="w-4 h-4 text-blue-400" />
                      LinkedIn
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-white/[0.09] bg-[#0b0d14] p-6 sm:p-8 shadow-2xl">
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-fullName"
                        className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-fullName"
                        name="fullName"
                        type="text"
                        value={formData.fullName}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? "error-fullName" : undefined}
                        placeholder="Jane Doe"
                        className={`w-full px-4 py-3 rounded-xl bg-[#07080d] text-sm text-white placeholder:text-zinc-600 border transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/40 ${
                          errors.fullName
                            ? "border-rose-500/60 focus:border-rose-500"
                            : "border-white/[0.1] focus:border-blue-500/60"
                        }`}
                      />
                      {errors.fullName && (
                        <p id="error-fullName" className="mt-1.5 text-xs text-rose-400">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "error-email" : undefined}
                        placeholder="jane@example.com"
                        className={`w-full px-4 py-3 rounded-xl bg-[#07080d] text-sm text-white placeholder:text-zinc-600 border transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/40 ${
                          errors.email
                            ? "border-rose-500/60 focus:border-rose-500"
                            : "border-white/[0.1] focus:border-blue-500/60"
                        }`}
                      />
                      {errors.email && (
                        <p id="error-email" className="mt-1.5 text-xs text-rose-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? "error-subject" : undefined}
                      placeholder="Web application inquiry or collaboration"
                      className={`w-full px-4 py-3 rounded-xl bg-[#07080d] text-sm text-white placeholder:text-zinc-600 border transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/40 ${
                        errors.subject
                          ? "border-rose-500/60 focus:border-rose-500"
                          : "border-white/[0.1] focus:border-blue-500/60"
                      }`}
                    />
                    {errors.subject && (
                      <p id="error-subject" className="mt-1.5 text-xs text-rose-400">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "error-message" : undefined}
                      placeholder="Share a brief overview of your project, timeline, or goals..."
                      className={`w-full px-4 py-3 rounded-xl bg-[#07080d] text-sm text-white placeholder:text-zinc-600 border transition-colors resize-y min-h-[130px] focus:outline-none focus:ring-2 focus:ring-blue-500/40 ${
                        errors.message
                          ? "border-rose-500/60 focus:border-rose-500"
                          : "border-white/[0.1] focus:border-blue-500/60"
                      }`}
                    />
                    {errors.message && (
                      <p id="error-message" className="mt-1.5 text-xs text-rose-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Status Feedback Banner */}
                  {submitState === "error" && submitFeedback && (
                    <div
                      role="alert"
                      className="p-4 rounded-xl border border-rose-500/30 bg-rose-500/10 flex items-start gap-3 text-sm text-rose-200"
                    >
                      <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                      <span>{submitFeedback}</span>
                    </div>
                  )}

                  {submitState === "sent" && submitFeedback && (
                    <div
                      role="status"
                      className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 flex items-start gap-3 text-sm text-emerald-200"
                    >
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{submitFeedback}</span>
                    </div>
                  )}

                  {submitState === "prepared" && preparedPayload && (
                    <div
                      role="status"
                      className="p-5 rounded-xl border border-blue-500/30 bg-blue-500/[0.08] space-y-3"
                    >
                      <div className="flex items-start gap-2.5 text-sm text-blue-100">
                        <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                        <span>{submitFeedback}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <a
                          href={buildMailtoHref()}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Open in Email App</span>
                        </a>
                        <a
                          href={buildWhatsAppHref()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-zinc-100 bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.1] transition-colors"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Send via WhatsApp</span>
                        </a>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(
                              `Subject: ${preparedPayload.subject}\nFrom: ${preparedPayload.fullName} (${preparedPayload.email})\n\n${preparedPayload.message}`,
                              "draft"
                            )
                          }
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium text-zinc-300 hover:text-white bg-white/[0.04] border border-white/[0.08] transition-colors"
                        >
                          {copiedField === "draft" ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              <span>Copied Draft</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy Message</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitState === "submitting"}
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 disabled:opacity-60 shadow-[0_10px_30px_-10px_rgba(59,130,246,0.5)] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {submitState === "submitting" ? "Sending Message..." : "Send Message"}
                    </span>
                  </button>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
