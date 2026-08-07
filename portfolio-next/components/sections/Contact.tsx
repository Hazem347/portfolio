"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { WeaveCard } from "@/components/ui/WeaveCard";
import {
  Mail, Phone, MapPin, ExternalLink,
  Send, CheckCircle,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, FiverrIcon } from "@/components/ui/SocialIcons";

const contactDetails = [
  { icon: Mail, label: "Email", value: "qadeerhazem@gmail.com", href: "mailto:qadeerhazem@gmail.com" },
  { icon: Phone, label: "Phone", value: "+92 329 033 5528", href: "tel:+923290335528" },
  { icon: MapPin, label: "Location", value: "Islamabad, Pakistan", href: null },
];

const socialLinks = [
  { icon: LinkedinIcon, label: "LinkedIn", href: "https://linkedin.com/in/qadeer-hazem" },
  { icon: GithubIcon, label: "GitHub", href: "https://github.com/Hazem347" },
  { icon: FiverrIcon, label: "Fiverr", href: "https://www.fiverr.com/sellers/qadeer_hazem" },
];

export function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form is styled but non-functional per user preference.
    // To activate: replace with Formspree fetch or EmailJS call.
    setStatus("success");
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setStatus("idle"), 5000);
  };

  const inputClass =
    "w-full px-0 py-3 bg-transparent border-b border-white/10 text-text-primary placeholder:text-text-faint text-sm focus:outline-none focus:border-accent-amber transition-colors duration-300 rounded-none";

  return (
    <section id="contact" className="section-padding relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-amber/20 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Build"
          highlight="Something"
          description="Whether you have a project brief ready or just an idea — I'm interested in hearing it. Response within 24 hours, always."
        />

        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-12">
          {/* Left: Contact Details */}
          <ScrollReveal direction="left">
            <div className="space-y-6">
              <WeaveCard className="p-8">
                <h3 className="font-display text-xl font-semibold text-text-primary mb-6">
                  Contact Details
                </h3>

                <div className="space-y-5">
                  {contactDetails.map(({ icon: Icon, label, value, href }) => (
                    <div key={label} className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-surface-light/30 border border-white/5 flex items-center justify-center shrink-0">
                        <Icon size={17} className="text-text-muted" />
                      </div>
                      <div>
                        <p className="text-text-faint text-xs mb-0.5">{label}</p>
                        {href ? (
                          <a
                            href={href}
                            className="text-text-primary text-sm font-medium hover:text-accent-amber transition-colors"
                          >
                            {value}
                          </a>
                        ) : (
                          <p className="text-text-primary text-sm font-medium">{value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </WeaveCard>

              {/* Socials */}
              <WeaveCard className="p-8">
                <h3 className="font-display text-lg font-semibold text-text-primary mb-4">
                  Professional Profiles
                </h3>
                <div className="flex flex-col gap-3">
                  {socialLinks.map(({ icon: Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-text-muted hover:text-text-primary group transition-colors"
                      id={`contact-social-${label.toLowerCase()}`}
                    >
                      <div className="w-8 h-8 rounded-lg bg-surface-light/30 border border-white/5 flex items-center justify-center group-hover:border-accent-amber/30 group-hover:bg-accent-amber/10 transition-all duration-300">
                        <Icon size={14} />
                      </div>
                      <span className="text-sm font-medium">{label}</span>
                      <ExternalLink size={11} className="opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
                    </a>
                  ))}
                </div>
              </WeaveCard>
            </div>
          </ScrollReveal>

          {/* Right: Form */}
          <ScrollReveal direction="right">
            <WeaveCard className="p-8 h-full">
              <h3 className="font-display text-xl font-semibold text-text-primary mb-6">
                Send a Message
              </h3>

              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 p-4 rounded-xl bg-green-500/10 border border-green-500/25 mb-6"
                >
                  <CheckCircle size={18} className="text-green-400" />
                  <p className="text-green-300 text-sm font-medium">
                    Message sent — I&apos;ll get back to you within 24 hours.
                  </p>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4" id="contact-form">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs text-text-muted mb-1.5 font-medium">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="John Smith"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs text-text-muted mb-1.5 font-medium">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="john@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs text-text-muted mb-1.5 font-medium">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Website development project"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs text-text-muted mb-1.5 font-medium">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={6}
                    placeholder="Tell me about your project — what you need, your timeline, and any specific requirements..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <MagneticButton
                  type="submit"
                  className="w-full group relative flex items-center justify-center gap-2 py-4 text-text-primary font-medium text-sm tracking-wide transition-colors hover:text-accent-amber"
                  id="contact-send-btn"
                >
                  <Send size={16} className="text-text-muted group-hover:text-accent-amber transition-colors" />
                  <span>Send Message</span>
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white/20 transition-all group-hover:bg-accent-amber" />
                </MagneticButton>

                <p className="text-center text-text-faint text-xs">
                  Prefer email? Write directly to{" "}
                  <a href="mailto:qadeerhazem@gmail.com" className="text-accent-amber hover:underline">
                    qadeerhazem@gmail.com
                  </a>
                </p>
              </form>
            </WeaveCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
