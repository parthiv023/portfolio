import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github, Sparkles, Shield, Eye } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: 'Smart Dermatology',
    description:
      'AI-Based Skin Disease Detection and Treatment Guidance. A comprehensive web app that integrates Google GenAI for analyzing skin conditions with automated diagnosis, severity assessment, medication recommendations, and nearby dermatologist finder.',
    image: '/images/project-dermatology.jpg',
    tags: ['React', 'Google GenAI', 'Geolocation API', 'Responsive UI'],
    icon: Sparkles,
    color: '#0066FF',
    github: '#',
    live: '#',
  },
  {
    title: 'PhishDetect',
    description:
      'Machine Learning techniques for proactive phishing defense. A full-stack web application that leverages ML algorithms and VirusTotal API to accurately classify websites as safe or malicious, providing users with a secure browsing experience.',
    image: '/images/project-phishdetect.jpg',
    tags: ['Python', 'Flask', 'ML Algorithms', 'VirusTotal API'],
    icon: Shield,
    color: '#00CC66',
    github: '#',
    live: '#',
  },
  {
    title: 'ArcVision',
    description:
      'Image Recognition API Using YOLO. A Flask-based API for real-time image recognition using YOLOv3-tiny, handling image uploads and providing object detection results with high performance through non-maximum suppression optimization.',
    image: '/images/project-arcvision.jpg',
    tags: ['Python', 'YOLOv3-tiny', 'Flask', 'OpenCV'],
    icon: Eye,
    color: '#FF6B35',
    github: '#',
    live: '#',
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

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

      // Cards animation
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.project-card');
        cards.forEach((card, index) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 80, rotateX: 15 },
            {
              opacity: 1,
              y: 0,
              rotateX: 0,
              duration: 0.8,
              delay: index * 0.15,
              ease: 'expo.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative section-padding overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0066FF]/5 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div ref={headingRef} className="text-center mb-16">
          <span className="inline-block px-4 py-2 text-sm font-medium text-[#0066FF] bg-[#0066FF]/10 rounded-full mb-4">
            Projects
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Featured <span className="text-gradient">Works</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A showcase of my best projects, demonstrating expertise in AI/ML,
            web development, and backend systems.
          </p>
        </div>

        {/* Projects Grid */}
        <div ref={cardsRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={index}
                className="project-card group relative glass-card rounded-2xl overflow-hidden hover:border-[#0066FF]/30 transition-all duration-500"
                style={{ perspective: '1000px' }}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
                  
                  {/* Icon Badge */}
                  <div
                    className="absolute top-4 right-4 p-2 rounded-lg backdrop-blur-md"
                    style={{ backgroundColor: `${project.color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: project.color }} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#0066FF] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 text-xs font-medium text-gray-400 bg-white/5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-4">
                    <a
                      href={project.github}
                      className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                    <a
                      href={project.live}
                      className="flex items-center gap-2 text-sm text-[#0066FF] hover:text-[#00CCFF] transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  </div>
                </div>

                {/* Hover Glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${project.color}10, transparent 70%)`,
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* View All Projects CTA */}
        <div className="text-center mt-12">
          <a
            href="https://github.com/parthiv023"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 text-base font-medium text-white border border-white/20 rounded-full hover:bg-white/10 transition-all duration-300"
          >
            <Github className="w-5 h-5" />
            View All Projects
          </a>
        </div>
      </div>
    </section>
  );
}
