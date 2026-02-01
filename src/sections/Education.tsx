import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const educationData = [
  {
    degree: 'B.Tech Computer Science (AI & ML)',
    institution: 'MLR Institute of Technology',
    grade: '8.23 CGPA',
    period: '2022 – 2026',
    location: 'Hyderabad, Telangana',
    icon: Award,
  },
  {
    degree: 'Intermediate (MPC)',
    institution: 'Narayana Junior College',
    grade: '95.4%',
    period: '2020 – 2022',
    location: 'Hyderabad, Telangana',
    icon: GraduationCap,
  },
  {
    degree: 'Secondary School Certificate',
    institution: 'Narayana High School',
    grade: '10.0 CGPA',
    period: '2020',
    location: 'Hyderabad, Telangana',
    icon: GraduationCap,
  },
];

export default function Education() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline line animation
      if (progressRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 1.5,
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 70%',
              end: 'bottom 30%',
              scrub: 1,
            },
          }
        );
      }

      // Education cards animation
      const cards = timelineRef.current?.querySelectorAll('.edu-card');
      cards?.forEach((card, index) => {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            x: index % 2 === 0 ? -50 : 50,
          },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      // Node animations
      const nodes = timelineRef.current?.querySelectorAll('.timeline-node');
      nodes?.forEach((node, index) => {
        gsap.fromTo(
          node,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            delay: index * 0.2,
            ease: 'elastic.out(1, 0.5)',
            scrollTrigger: {
              trigger: node,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative section-padding overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0066FF]/5 to-transparent" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 text-sm font-medium text-[#0066FF] bg-[#0066FF]/10 rounded-full mb-4">
            Education
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Academic <span className="text-gradient">Journey</span>
          </h2>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-white/10 md:-translate-x-1/2">
            <div
              ref={progressRef}
              className="absolute inset-x-0 top-0 bg-gradient-to-b from-[#0066FF] to-[#00CCFF] origin-top"
              style={{ height: '100%' }}
            />
          </div>

          {/* Education Items */}
          <div className="space-y-12">
            {educationData.map((edu, index) => {
              const Icon = edu.icon;
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`relative flex items-start md:items-center ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Node */}
                  <div className="timeline-node absolute left-4 md:left-1/2 w-4 h-4 bg-[#0066FF] rounded-full border-4 border-[#0A0A0A] md:-translate-x-1/2 z-10 shadow-lg shadow-[#0066FF]/50" />

                  {/* Content Card */}
                  <div
                    className={`edu-card ml-12 md:ml-0 md:w-[45%] ${
                      isLeft ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'
                    }`}
                  >
                    <div className="glass-card rounded-2xl p-6 hover:border-[#0066FF]/30 transition-all duration-300 group">
                      {/* Icon & Degree */}
                      <div className="flex items-start gap-4 mb-4">
                        <div className="p-3 bg-[#0066FF]/10 rounded-xl group-hover:bg-[#0066FF]/20 transition-colors">
                          <Icon className="w-6 h-6 text-[#0066FF]" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white group-hover:text-[#0066FF] transition-colors">
                            {edu.degree}
                          </h3>
                          <p className="text-gray-400">{edu.institution}</p>
                        </div>
                      </div>

                      {/* Details */}
                      <div className="flex flex-wrap gap-4 text-sm">
                        <div className="flex items-center gap-2 text-gray-500">
                          <Calendar className="w-4 h-4" />
                          <span>{edu.period}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-500">
                          <MapPin className="w-4 h-4" />
                          <span>{edu.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[#0066FF] font-medium">
                          <Award className="w-4 h-4" />
                          <span>{edu.grade}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
