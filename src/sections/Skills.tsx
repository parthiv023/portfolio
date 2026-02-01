import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  SiPython,
  SiC,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiFlask,
  SiTensorflow,
  SiPytorch,
  SiOpencv,
  SiMongodb,
  SiPostgresql,
  SiOracle,
  SiFastapi,
} from 'react-icons/si';
import { FaCode, FaJava, FaDatabase, FaBrain, FaGlobe } from 'react-icons/fa';
import { MdCode } from 'react-icons/md';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    id: 'languages',
    name: 'Languages',
    icon: MdCode,
    skills: [
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'Java', icon: FaJava, color: '#007396' },
      { name: 'C', icon: SiC, color: '#A8B9CC' },
      { name: 'PL/SQL', icon: SiOracle, color: '#F80000' },
    ],
  },
  {
    id: 'webdev',
    name: 'Web Dev',
    icon: FaGlobe,
    skills: [
      { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: SiCss3, color: '#1572B6' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'Flask', icon: SiFlask, color: '#000000' },
      { name: 'FastAPI', icon: SiFastapi, color: '#009688' },
    ],
  },
  {
    id: 'ml',
    name: 'Python & ML',
    icon: FaBrain,
    skills: [
      { name: 'TensorFlow', icon: SiTensorflow, color: '#FF6F00' },
      { name: 'Keras', icon: SiPytorch, color: '#D00000' },
      { name: 'Scikit-learn', icon: FaCode, color: '#F7931E' },
      { name: 'OpenCV', icon: SiOpencv, color: '#5C3EE8' },
      { name: 'Pandas', icon: SiPython, color: '#150458' },
      { name: 'NumPy', icon: SiPython, color: '#013243' },
    ],
  },
  {
    id: 'databases',
    name: 'Databases',
    icon: FaDatabase,
    skills: [
      { name: 'SQL', icon: SiPostgresql, color: '#336791' },
      { name: 'NoSQL', icon: SiMongodb, color: '#47A248' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
    ],
  },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('languages');
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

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

      // Tabs animation
      if (tabsRef.current) {
        gsap.fromTo(
          tabsRef.current.children,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: tabsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Animate grid when category changes
  useEffect(() => {
    if (gridRef.current) {
      const cards = gridRef.current.querySelectorAll('.skill-card');
      gsap.fromTo(
        cards,
        { opacity: 0, y: 30, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.4,
          stagger: 0.05,
          ease: 'back.out(1.4)',
        }
      );
    }
  }, [activeCategory]);

  const activeSkills =
    skillCategories.find((cat) => cat.id === activeCategory)?.skills || [];

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative section-padding overflow-hidden"
    >
      {/* Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0066FF]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#00CCFF]/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div ref={headingRef} className="text-center mb-12">
          <span className="inline-block px-4 py-2 text-sm font-medium text-[#0066FF] bg-[#0066FF]/10 rounded-full mb-4">
            Skills
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Technical <span className="text-gradient">Expertise</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A comprehensive toolkit of technologies I've mastered through projects,
            certifications, and continuous learning.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          ref={tabsRef}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {skillCategories.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? 'bg-[#0066FF] text-white shadow-lg shadow-[#0066FF]/30'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {category.name}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
        >
          {activeSkills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.name}
                className="skill-card glass-card rounded-xl p-6 text-center hover:border-[#0066FF]/30 transition-all duration-300 group cursor-pointer"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div
                  className="w-12 h-12 mx-auto mb-3 flex items-center justify-center rounded-lg bg-white/5 group-hover:scale-110 transition-transform duration-300"
                  style={{ color: skill.color }}
                >
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-medium text-white group-hover:text-[#0066FF] transition-colors">
                  {skill.name}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
