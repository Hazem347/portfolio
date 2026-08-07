"use client";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WeaveCard } from "@/components/ui/WeaveCard";
import { MessageSquare, Quote, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

// Update this array as you collect real quotes.
// If empty, the component elegantly degrades to a "coming soon" state.
const testimonials: { quote: string; name: string; role: string }[] = [];

export function Testimonials() {
  const hasTestimonials = testimonials.length > 0;

  return (
    <section id="testimonials" className="section-padding relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Client Feedback"
          title="What Clients"
          highlight="Say"
          centered
          description="Real words from real clients. Honest feedback is the strongest proof of delivery."
        />

        {!hasTestimonials ? (
          <div className="flex flex-col items-center justify-center mt-12">
            <WeaveCard className="p-10 max-w-xl text-center flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-surface-light/30 border border-white/5 flex items-center justify-center mb-6">
                <MessageSquare size={24} className="text-text-muted" />
              </div>
              <h3 className="font-display text-xl font-bold text-text-primary mb-3">
                Testimonials Coming Soon
              </h3>
              <p className="text-text-muted text-sm font-light leading-relaxed mb-8 max-w-md">
                I only display verified feedback from genuine clients. I'm actively collecting testimonials from recent projects to feature here. 
              </p>
              
              <div className="w-full h-px bg-white/5 mb-8" />
              
              <p className="text-text-faint text-xs uppercase tracking-widest mb-4">Past Client?</p>
              <a
                href="mailto:qadeerhazem@gmail.com?subject=Portfolio Testimonial Submission&body=Hi Abdul Qadeer,%0D%0A%0D%0AHere is my testimonial for your portfolio:%0D%0A%0D%0A[Your quote here]%0D%0A%0D%0A[Your Name]%0D%0A[Your Role/Company]"
                className="group inline-flex items-center gap-2 text-sm text-accent-amber hover:text-accent-blue transition-colors font-medium"
              >
                Submit a quick review <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </WeaveCard>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {testimonials.map((t, i) => (
              <WeaveCard key={i} delay={i * 0.1} className="p-8 flex flex-col justify-between">
                <div>
                  <Quote size={24} className="text-accent-amber/20 mb-6" />
                  <p className="text-text-primary text-sm font-light leading-relaxed italic mb-8">
                    "{t.quote}"
                  </p>
                </div>
                <div>
                  <div className="h-px w-12 bg-accent-amber/30 mb-4" />
                  <p className="text-text-primary font-bold text-sm tracking-wide">{t.name}</p>
                  <p className="text-text-muted text-xs font-light">{t.role}</p>
                </div>
              </WeaveCard>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
