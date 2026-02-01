import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, ExternalLink, Cloud, Database, Code } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const certifications = [
  {
    title: 'Oracle Cloud Infrastructure 2025',
    subtitle: 'Certified Generative AI Professional',
    issuer: 'Oracle',
    icon: Cloud,
    color: '#F80000',
    link: '#',
  },
  {
    title: 'Oracle Cloud Database Services',
    subtitle: '2025 Professional',
    issuer: 'Oracle',
    icon: Database,
    color: '#F80000',
    link: '#',
  },
  {
    title: 'Wipro TalentNext',
    subtitle: 'Java Full Stack',
    issuer: 'Wipro',
    icon: Code,
    color: '#5E35B1',
    link: '#',
  },
];

export default function Certifications() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Duplicate certifications for seamless loop
  const duplicatedCerts = [...certifications, ...certifications];

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="relative section-padding overflow-hidden"
    >
      {/* Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#0066FF]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div ref={headingRef} className="text-center mb-16">
          <span className="inline-block px-4 py-2 text-sm font-medium text-[#0066FF] bg-[#0066FF]/10 rounded-full mb-4">
            Certifications
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Professional <span className="text-gradient">Credentials</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Industry-recognized certifications that validate my expertise in
            cloud technologies, AI, and full-stack development.
          </p>
        </div>

        {/* Marquee Container */}
        <div
          ref={marqueeRef}
          className="relative overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Gradient Masks */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0A0A0A] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0A0A0A] to-transparent z-10 pointer-events-none" />

          {/* Marquee Track */}
          <div
            className={`flex gap-6 ${isPaused ? '' : 'animate-marquee'}`}
            style={{
              width: 'fit-content',
              animationPlayState: isPaused ? 'paused' : 'running',
            }}
          >
            {duplicatedCerts.map((cert, index) => {
              const Icon = cert.icon;
              return (
                <div
                  key={index}
                  className="flex-shrink-0 w-80 glass-card rounded-2xl p-6 hover:scale-105 hover:border-[#0066FF]/30 transition-all duration-300 group cursor-pointer"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="p-3 rounded-xl"
                      style={{ backgroundColor: `${cert.color}15` }}
                    >
                      <Icon
                        className="w-6 h-6"
                        style={{ color: cert.color }}
                      />
                    </div>
                    <Award className="w-5 h-5 text-gray-500 group-hover:text-[#0066FF] transition-colors" />
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-[#0066FF] transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-gray-400 mb-3">{cert.subtitle}</p>
                  <p className="text-xs text-gray-500">Issued by {cert.issuer}</p>

                  {/* Link */}
                  <a
                    href={cert.link}
                    className="inline-flex items-center gap-2 mt-4 text-sm text-[#0066FF] hover:text-[#00CCFF] transition-colors opacity-0 group-hover:opacity-100"
                  >
                    Verify
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              );
            })}
          </div>
        </div>

        {/* Static Grid for Mobile */}
        <div className="md:hidden grid gap-4 mt-8">
          {certifications.map((cert, index) => {
            const Icon = cert.icon;
            return (
              <div
                key={index}
                className="glass-card rounded-2xl p-5"
              >
                <div className="flex items-center gap-4">
                  <div
                    className="p-3 rounded-xl"
                    style={{ backgroundColor: `${cert.color}15` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: cert.color }} />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      {cert.title}
                    </h3>
                    <p className="text-sm text-gray-400">{cert.subtitle}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
