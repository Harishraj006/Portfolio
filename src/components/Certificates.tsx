import React, { useEffect, useRef } from 'react';
import { Award, ArrowUpRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CERTIFICATES } from '../data/portfolioData';
import type { Certificate } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface CertificatesProps {
  onSelectCertificate: (cert: Certificate) => void;
}

export const Certificates: React.FC<CertificatesProps> = ({ onSelectCertificate }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        })
        .fromTo(titleRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' })
        .fromTo(
          '.certificate-item',
          { y: 25, opacity: 0, scale: 0.96 },
          { y: 0, opacity: 1, scale: 1, duration: 0.45, stagger: 0.06, ease: 'back.out(1.3)' },
          '-=0.2'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="certificates"
      ref={sectionRef}
      className="relative w-full text-gray-100 py-28 px-4 md:px-10 lg:px-16 overflow-hidden border-t border-white/5"
    >
      {/* Section Title */}
      <div ref={titleRef} className="flex flex-col items-center text-center mb-16 z-10 relative">
        <span className="text-[#a31515] font-bold uppercase text-sm md:text-base tracking-[0.2em] mb-2 flex items-center gap-1.5">
          <Award className="w-4 h-4 md:w-5 md:h-5 text-[#a31515]" aria-hidden="true" />
          Verified Credentials
        </span>
        <h2 className="text-5xl md:text-7xl font-black tracking-tight uppercase text-white">
          CERTIFICATES.
        </h2>
        <div className="w-20 h-1.5 bg-[#a31515] mt-3 rounded-full" />
      </div>

      {/* Certificates Grid */}
      <div className="relative max-w-7xl mx-auto z-10">
        <div className="red-halo" aria-hidden="true" />
        <div className="grid-blur relative flex flex-wrap justify-center gap-6">
          {CERTIFICATES.map((cert) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => onSelectCertificate(cert)}
              className="certificate-item glass glass-grid-card group w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] p-0 rounded-3xl overflow-hidden text-left flex flex-col cursor-pointer"
            >
              {/* 16:9 Certificate Preview */}
              <div className="relative aspect-video w-full overflow-hidden bg-black/60 border-b border-white/10">
                <img
                  src={cert.thumbnail}
                  alt={`${cert.title} certificate preview`}
                  loading="lazy"
                  draggable={false}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />
                <span className="glass-chip-red absolute left-3.5 bottom-3 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  {cert.category}
                </span>
                <span className="glass-chip absolute right-3.5 top-3 rounded-full px-3 py-1 text-[11px] font-mono font-bold text-gray-100">
                  {cert.date}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-5 md:p-6 flex-1 flex flex-col justify-between gap-4 w-full">
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-red-400">
                    {cert.issuer}
                  </span>
                  <h3 className="text-lg md:text-xl font-black text-white mt-1 leading-snug group-hover:text-[#ff334b] transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs md:text-sm text-gray-400 mt-1.5 leading-relaxed">
                    {cert.subtitle}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/10">
                  <div className="flex flex-wrap gap-1.5 min-w-0">
                    {cert.tags?.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="glass-chip rounded-full px-2.5 py-0.5 text-[11px] font-medium text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-gray-300 group-hover:text-white transition-colors">
                    View PDF
                    <ArrowUpRight className="w-3.5 h-3.5 text-red-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
