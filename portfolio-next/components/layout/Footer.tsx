"use client";
import { ExternalLink, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, FiverrIcon } from "@/components/ui/SocialIcons";

const navLinks = [
  { href: "#hero", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#languages", label: "Languages" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const socialLinks = [
  { icon: LinkedinIcon, href: "https://linkedin.com/in/qadeer-hazem", label: "LinkedIn" },
  { icon: GithubIcon, href: "https://github.com/Hazem347", label: "GitHub" },
  { icon: FiverrIcon, href: "https://www.fiverr.com/sellers/qadeer_hazem", label: "Fiverr" },
  { icon: Mail, href: "mailto:qadeerhazem@gmail.com", label: "Email" },
];

export function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="font-display font-bold text-xl mb-3">
              <span className="gradient-text">AQ.</span>
              <span className="text-text-primary"> Hazem</span>
            </div>
            <p className="text-text-muted text-sm leading-relaxed max-w-xs">
              Full-stack developer and UI/UX designer building premium web experiences for
              international clients from Islamabad, Pakistan.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-text-primary text-sm font-semibold mb-4 uppercase tracking-wider">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map(({ href, label }) => (
                <button
                  key={href}
                  onClick={() => handleNavClick(href)}
                  className="text-text-muted text-sm hover:text-text-primary transition-colors text-left"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Socials */}
          <div>
            <h4 className="text-text-primary text-sm font-semibold mb-4 uppercase tracking-wider">
              Connect
            </h4>
            <div className="flex flex-col gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-text-muted hover:text-text-primary transition-colors group"
                  id={`footer-social-${label.toLowerCase()}`}
                >
                  <div className="w-7 h-7 rounded-lg bg-surface-light/30 border border-white/5 flex items-center justify-center group-hover:border-accent-amber/30 group-hover:bg-accent-amber/10 transition-all duration-300">
                    <Icon size={13} />
                  </div>
                  <span className="text-sm">{label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-faint text-xs">
            © {new Date().getFullYear()} Abdul Qadeer Hazem. All rights reserved.
          </p>
          <p className="text-text-faint text-xs">
            Designed & built with precision in Islamabad, Pakistan.
          </p>
        </div>
      </div>
    </footer>
  );
}
