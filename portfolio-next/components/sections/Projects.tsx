"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { WeaveCard } from "@/components/ui/WeaveCard";
import { ExternalLink, X, ArrowUpRight, Code2, Shield, Network, Lock } from "lucide-react";
import Image from "next/image";

interface Project {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  tags: string[];
  problem: string;
  solution: string;
  process: string[];
  results: string;
  liveUrl?: string;
  featured: boolean;
  lmsGallery?: { img: string; title: string; desc: string }[];
}

const projects: Project[] = [
  {
    id: "study-forge",
    title: "Study Forge",
    subtitle: "Full-Stack Productivity Platform",
    image: "/img/studyforgecover.png",
    tags: ["React", "CSS", "JavaScript", "Component-Based Development"],
    problem:
      "Students lack a single organized environment to manage study materials, track academic activity, and stay focused on academic goals — most tools are either too generic (plain note apps) or too complex for daily study use.",
    solution:
      "A student-focused productivity platform with a modern, accessible interface for organizing learning resources and study workflows, built with a component-based frontend architecture for maintainability and speed.",
    process: [
      "UI/UX design and interface prototyping",
      "Responsive component-based frontend build",
      "Performance and accessibility optimization",
      "Iterative UX refinement based on real student workflows",
    ],
    results:
      "A deployed, responsive educational platform demonstrating full-stack frontend architecture, UI/UX design thinking, and performance-conscious modern web development.",
    liveUrl: "In active development",
    featured: true,
  },
  {
    id: "portfolio",
    title: "Personal Portfolio Website",
    subtitle: "Self-built · HTML5 / CSS3 / JS",
    image: "/img/P1.png",
    tags: ["HTML5", "CSS3", "JavaScript", "Glassmorphism", "Netlify"],
    problem:
      "Needed a professional online presence that demonstrates frontend skills while standing out from cookie-cutter templates in a crowded market.",
    solution:
      "Designed and built a responsive, glassmorphism-styled portfolio from scratch — custom animations, smooth scroll, and a clean information hierarchy built for both clients and recruiters.",
    process: [
      "Designed full visual system in Figma (dark palette, typography, component library)",
      "Built HTML/CSS/JS from scratch — no frameworks, full custom control",
      "Implemented scroll-triggered animations and mobile-first responsive layout",
      "Deployed to Netlify with continuous deployment from GitHub",
    ],
    results:
      "Live on Netlify — currently receiving real freelance inquiries. This new version (Next.js + R3F) is the evolution of that same portfolio.",
    liveUrl: "https://portfolioqadeer.netlify.app/",
    featured: true,
  },
  {
    id: "drqasimi",
    title: "Dr. Qasimi — Medical Website",
    subtitle: "Client project · Healthcare",
    image: "/img/image3.png",
    tags: ["HTML", "CSS", "JavaScript", "Responsive Design", "UI/UX", "Netlify"],
    problem:
      "A healthcare professional had zero digital presence — prospective patients couldn't find them online, and there was no trust signal for new referrals.",
    solution:
      "Built a clean, professional medical website establishing credibility through clear information architecture, accessibility-first design, and patient-centric navigation.",
    process: [
      "Information architecture workshop: mapped patient journey from landing to booking",
      "Designed trust-building UI with professional colour palette and clear hierarchy",
      "Built fully responsive HTML/CSS/JS site — accessibility contrast ratios met throughout",
      "Deployed to Netlify; handed off to client with documentation",
    ],
    results:
      "Live, deployed site giving Dr. Qasimi a professional online identity. Real client, real handoff, real ongoing use.",
    liveUrl: "https://drqasimi.netlify.app/",
    featured: true,
  },
  {
    id: "lms",
    title: "LMS Mobile Application",
    subtitle: "Concept / Project · EdTech",
    image: "/img/lms-img/coverimg.png",
    tags: ["Mobile UX", "UI Design", "LMS", "Educational Tech", "Figma"],
    problem:
      "Students in under-resourced educational environments lack access to structured, mobile-first digital learning tools — existing LMS platforms are desktop-centric and overwhelming.",
    solution:
      "Designed a Learning Management System mobile app concept focused on simplicity, offline-capable UX patterns, and progressive course management for both instructors and students.",
    process: [
      "User research: identified key pain points in existing LMS tools (Moodle, Canvas) for mobile users",
      "Designed user flows: student dashboard, course browser, lesson viewer, progress tracker",
      "Created high-fidelity Figma prototypes with accessibility and low-bandwidth considerations",
      "Presented concept as a full UX case study with design rationale",
    ],
    results:
      "Complete UX concept demonstrating mobile-first educational product thinking — full Figma prototype with documented design decisions.",
    featured: true,
    lmsGallery: [
      { img: "5.jpeg", title: "Student Dashboard", desc: "Intuitive quick-actions grid for core university services and easy navigation." },
      { img: "2.jpeg", title: "Progress Tracking", desc: "CGPA evolution, credits completion, and visual degree timelines." },
      { img: "6.jpeg", title: "Course Management", desc: "Academic dates, semester course lists, and registration tracking." },
      { img: "4.jpeg", title: "University Services", desc: "Digital application tracking for certificates and administrative requests." },
      { img: "3.jpeg", title: "Exam Scheduling", desc: "Upcoming exams timeline with integrated admit card downloads." },
      { img: "1.jpeg", title: "Field Internships", desc: "Industrial placement tracking with radius-based check-ins and journals." }
    ]
  },
  {
    id: "gym",
    title: "Elite Fitness GYM Landing Page",
    subtitle: "Client project · Fitness",
    image: "/img/gym.png",
    tags: ["HTML5", "CSS3", "Responsive", "Local SEO", "Conversion Design"],
    problem:
      "A local gym needed an online presence that captured local search traffic and converted visitors into memberships — their existing reach was purely word-of-mouth.",
    solution:
      "High-energy, dark-themed conversion landing page with dynamic hero, coaching package tiers, weekly timetable, and local SEO targeting Haripur region.",
    process: [
      "Competitive analysis of local fitness websites",
      "Designed dark, high-contrast UI optimised for energy and urgency",
      "Built HTML5/CSS3 — interactive package tiers, animated sections, mobile-first",
      "Integrated local SEO meta tags, structured data, and regional keywords",
    ],
    results:
      "Delivered conversion-optimised landing page with integrated local SEO for regional discovery.",
    featured: false,
  },
];

const cyberProjects = [
  {
    icon: Network,
    title: "Network Sniffer Tool",
    description:
      "Built in Python with Scapy — live packet capture and TCP/UDP traffic analysis for anomaly detection. Real-time protocol inspection with packet payload logging.",
    tags: ["Python", "Scapy", "Network Security", "Traffic Analysis"],
    image: "/img/imgcybersecurity-1.png",
  },
  {
    icon: Shield,
    title: "Phishing Awareness Training",
    description:
      "Comprehensive educational material on social engineering tactics, phishing identification, prevention strategies, and MFA/2FA implementation for organisations.",
    tags: ["Security Training", "Social Engineering", "2FA", "MFA"],
    image: "/img/imgcybersecurity-2.png",
  },
  {
    icon: Lock,
    title: "Secure Coding Review — Flask App",
    description:
      "Full security audit of a vulnerable Flask web application: implemented password hashing (Werkzeug), secured database storage, fixed SQL exposure, disabled debug mode in production.",
    tags: ["Flask", "Werkzeug", "Security Audit", "Python"],
    image: "/img/imgcybersecurity-3.png",
  },
];

function ProjectCard({ project, onClick }: { project: Project; onClick: () => void }) {
  return (
    <WeaveCard className="group cursor-pointer flex flex-col h-full" delay={0}>
      <div onClick={onClick} className="h-full flex flex-col">
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12101C] via-transparent to-transparent opacity-80" />
        <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-surface/50 backdrop-blur-md border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <ArrowUpRight size={15} className="text-accent-amber" />
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <p className="text-text-faint text-xs font-medium tracking-wide uppercase mb-2">{project.subtitle}</p>
        <h3 className="font-display text-2xl font-semibold text-text-primary mb-3 leading-snug">
          {project.title}
        </h3>
        <p className="text-text-muted text-sm leading-relaxed mb-5 line-clamp-2">
          {project.solution}
        </p>
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-full text-[10px] font-medium bg-surface/50 border border-white/10 text-text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      </div>
    </WeaveCard>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ type: "spring", stiffness: 100, damping: 20, mass: 1 }}
          className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-panel rounded-3xl border border-white/15 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 z-10 w-9 h-9 rounded-full glass-panel border border-white/20 flex items-center justify-center hover:border-white/40 hover:bg-white/[0.05] transition-all"
            id="modal-close-btn"
          >
            <X size={16} />
          </button>

          {/* Image */}
          <div className="relative h-64 md:h-80 overflow-hidden rounded-t-3xl border-b border-white/5">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              sizes="1000px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#12101C] via-transparent to-transparent opacity-90" />
          </div>

          <div className="p-6 md:p-10">
            <p className="text-text-faint text-xs font-semibold tracking-[0.15em] uppercase mb-2">{project.subtitle}</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-text-primary mb-8">{project.title}</h2>

            {/* Case study grid */}
            <div className="grid md:grid-cols-2 gap-8 mb-10">
              <div>
                <h4 className="text-accent-blue text-xs font-semibold tracking-widest uppercase mb-3">Problem</h4>
                <p className="text-text-muted text-sm leading-relaxed">{project.problem}</p>
              </div>
              <div>
                <h4 className="text-accent-cyan text-xs font-semibold tracking-widest uppercase mb-3">Solution</h4>
                <p className="text-text-muted text-sm leading-relaxed">{project.solution}</p>
              </div>
            </div>

            <div className="mb-10">
              <h4 className="text-text-primary text-xs font-semibold tracking-widest uppercase mb-4">Process</h4>
              <ul className="space-y-3">
                {project.process.map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm text-text-muted">
                    <span className="text-accent-blue font-bold shrink-0 mt-0.5">{i + 1}.</span>
                    {step}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-10 p-5 rounded-2xl bg-surface-light/50 border border-white/5">
              <h4 className="text-text-primary text-xs font-semibold tracking-widest uppercase mb-2">Results</h4>
              <p className="text-text-muted text-sm leading-relaxed">{project.results}</p>
            </div>

            {/* Feature Spotlight Gallery (if any, like LMS) */}
            {project.lmsGallery && (
              <div className="mb-12 mt-12 pt-8 border-t border-white/5">
                <h3 className="font-display text-2xl font-bold text-text-primary mb-8 text-center">Feature Spotlight</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {project.lmsGallery.map((feature, idx) => (
                    <div key={idx} className="group flex flex-col items-center">
                      {/* Mobile Device Frame */}
                      <div className="relative w-full max-w-[220px] aspect-[1/2] rounded-[2.5rem] border-[8px] border-[#1a1a24] bg-[#1a1a24] shadow-2xl overflow-hidden mb-5 group-hover:-translate-y-2 transition-transform duration-500">
                        {/* Dynamic Island / Notch Mock */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-[#1a1a24] rounded-b-2xl z-10"></div>
                        
                        <Image
                          src={`/img/lms-img/${feature.img}`}
                          alt={feature.title}
                          fill
                          className="object-cover"
                          sizes="256px"
                        />
                      </div>
                      <div className="text-center px-2">
                        <h4 className="text-text-primary text-sm font-semibold mb-1.5">{feature.title}</h4>
                        <p className="text-text-muted text-[11px] leading-relaxed font-light">{feature.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-10">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-full text-xs font-medium bg-accent-blue/10 text-accent-blue border border-accent-blue/20"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Live demo link */}
            {project.liveUrl && (
              <a
                href={project.liveUrl.startsWith("http") ? project.liveUrl : undefined}
                target={project.liveUrl.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 ${
                  project.liveUrl.startsWith("http") 
                    ? "text-white hover:opacity-90 shadow-lg hover:shadow-accent-blue/30"
                    : "text-text-muted bg-surface/50 border border-white/5 cursor-not-allowed"
                }`}
                style={project.liveUrl.startsWith("http") ? { background: "linear-gradient(135deg, #3B6EFF, #2B4EDF)" } : {}}
                id={`modal-live-demo-${project.id}`}
              >
                {project.liveUrl.startsWith("http") ? <ExternalLink size={15} /> : null}
                {project.liveUrl.startsWith("http") ? "View Live Site" : project.liveUrl}
              </a>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const featured = projects.filter((p) => p.featured);

  return (
    <>
      <section id="projects" className="section-padding relative">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            eyebrow="Selected Work"
            title="Projects"
            highlight="& Case Studies"
            description="Real projects, real clients, real results. Consolidating comprehensive case studies and specific proof-of-concepts."
          />

          {/* Flagship Projects (Large Grid) */}
          <div className="grid md:grid-cols-2 gap-8 mb-16 mt-8">
            {featured.map((project, i) => (
              <ScrollReveal key={project.id} delay={i * 0.1}>
                <ProjectCard
                  project={project}
                  onClick={() => setSelectedProject(project)}
                />
              </ScrollReveal>
            ))}
          </div>

          {/* Secondary Work & Security Work */}
          <div className="mt-20 border-t border-white/5 pt-20">
            <div className="grid lg:grid-cols-2 gap-16">
              
              {/* Left Column: Other Development Work */}
              <div>
                <h3 className="font-display text-xl font-semibold text-text-primary mb-2">Other Work</h3>
                <p className="text-text-muted text-sm mb-6 font-light">Additional projects and landing pages.</p>
                <div className="grid gap-5">
                  {projects
                    .filter((p) => !p.featured)
                    .map((project, i) => (
                      <ScrollReveal key={project.id} delay={i * 0.1}>
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          transition={{ type: "spring", stiffness: 200, damping: 20 }}
                          className="glass-panel p-5 flex flex-col sm:flex-row gap-5 cursor-pointer hover:bg-white/[0.08] hover:border-white/20 transition-all duration-300 group"
                          onClick={() => setSelectedProject(project)}
                        >
                          {/* Image preview for small cards */}
                          <div className="w-full sm:w-24 h-32 sm:h-24 rounded-lg overflow-hidden relative shrink-0">
                            <Image 
                              src={project.image}
                              alt={project.title}
                              fill
                              className="object-cover group-hover:scale-110 transition-transform duration-500"
                              sizes="(max-width: 640px) 100vw, 96px"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                          </div>
                          <div className="flex flex-col justify-center">
                            <h4 className="font-display font-semibold text-text-primary text-base mb-1.5 group-hover:text-accent-amber transition-colors flex justify-between items-center">
                              {project.title}
                              <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                            </h4>
                            <p className="text-text-muted text-xs leading-relaxed line-clamp-2 font-light">{project.solution}</p>
                            <div className="flex flex-wrap gap-2 mt-3">
                              {project.tags.slice(0, 3).map((tag) => (
                                <span key={tag} className="text-[10px] text-text-faint bg-surface/50 px-2.5 py-1 rounded-sm border border-white/5">{tag}</span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      </ScrollReveal>
                    ))}
                </div>
              </div>

              {/* Right Column: Security Work */}
              <div>
                <h3 className="font-display text-xl font-semibold text-text-primary mb-2 flex items-center gap-2">
                  <Shield size={20} className="text-green-400" /> Security Work
                </h3>
                <p className="text-text-muted text-sm mb-6 font-light">Applied security fundamentals and vulnerability analysis.</p>
                <div className="grid gap-5">
                  {cyberProjects.map(({ icon: Icon, title, description, tags, image }, i) => (
                    <ScrollReveal key={title} delay={i * 0.12}>
                      <motion.div 
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 200, damping: 20 }}
                        className="glass-panel p-5 flex flex-col sm:flex-row gap-5 hover:bg-green-500/5 hover:border-green-500/20 transition-all duration-300 group"
                      >
                        {/* Image preview */}
                        <div className="w-full sm:w-24 h-32 sm:h-24 rounded-lg overflow-hidden relative shrink-0">
                          <Image 
                            src={image}
                            alt={title}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500 opacity-80"
                            sizes="(max-width: 640px) 100vw, 96px"
                          />
                          <div className="absolute inset-0 bg-[#07070F]/50 group-hover:bg-[#07070F]/20 transition-colors" />
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center">
                              <Icon size={18} className="text-green-400 opacity-90 drop-shadow-md" />
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col justify-center">
                          <h4 className="font-display font-semibold text-text-primary text-base mb-1.5 group-hover:text-green-400 transition-colors">{title}</h4>
                          <p className="text-text-muted text-xs leading-relaxed line-clamp-2 font-light">{description}</p>
                          <div className="flex flex-wrap gap-2 mt-3">
                            {tags.slice(0, 3).map((tag) => (
                              <span key={tag} className="text-[10px] text-green-400/90 bg-green-500/10 px-2.5 py-1 rounded-sm border border-green-500/20">{tag}</span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}
