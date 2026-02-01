import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Brain, Database, Globe } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: '8.23', label: 'CGPA', icon: Brain },
  { value: '3+', label: 'Years Coding', icon: Code2 },
  { value: '3', label: 'Projects', icon: Database },
  { value: '5+', label: 'Technologies', icon: Globe },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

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

      // Body text animation
      if (bodyRef.current) {
        gsap.fromTo(
          bodyRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: 0.2,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: bodyRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Stats animation
      if (statsRef.current) {
        const statCards = statsRef.current.querySelectorAll('.stat-card');
        gsap.fromTo(
          statCards,
          { opacity: 0, scale: 0.8, rotateY: -30 },
          {
            opacity: 1,
            scale: 1,
            rotateY: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative section-padding overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#0066FF]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#00CCFF]/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 text-sm font-medium text-[#0066FF] bg-[#0066FF]/10 rounded-full mb-4">
            About Me
          </span>
          <h2
            ref={headingRef}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
          >
            Passionate About{' '}
            <span className="text-gradient">Intelligent Systems</span>
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <p
              ref={bodyRef}
              className="text-gray-400 text-lg leading-relaxed mb-6"
            >
              Aspiring AI Engineer with hands-on experience in machine learning,
              computer vision, and backend development using Python. I have built
              complete intelligent systems that include data preprocessing, model
              training and API integration.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              My journey in tech started with a curiosity about how machines can
              learn and evolve. Today, I'm focused on creating effective, secure,
              and efficient technology solutions that make a real impact.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              When I'm not coding, you'll find me exploring new AI research papers,
              contributing to open-source projects, or mentoring aspiring developers.
            </p>
          </div>

          {/* Stats Grid */}
          <div ref={statsRef} className="grid grid-cols-2 gap-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="stat-card glass-card rounded-2xl p-6 hover:border-[#0066FF]/30 transition-all duration-300 group"
                  style={{ perspective: '1000px' }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-[#0066FF]/10 rounded-lg group-hover:bg-[#0066FF]/20 transition-colors">
                      <Icon className="w-5 h-5 text-[#0066FF]" />
                    </div>
                  </div>
                  <div className="text-3xl sm:text-4xl font-bold text-white mb-1 group-hover:text-[#0066FF] transition-colors">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Floating Connection Lines (SVG) */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
          style={{ zIndex: 0 }}
        >
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0066FF" stopOpacity="0" />
              <stop offset="50%" stopColor="#0066FF" stopOpacity="1" />
              <stop offset="100%" stopColor="#00CCFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 100 200 Q 400 100 700 300 T 1100 200"
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="1"
            strokeDasharray="5,5"
            className="animate-pulse"
          />
        </svg>
      </div>
    </section>
  );
}
