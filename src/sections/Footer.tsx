import { Heart, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 border-t border-white/5">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0066FF]/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="text-2xl font-bold tracking-tight inline-block mb-2"
            >
              <span className="text-white">Parthiv</span>
              <span className="text-[#0066FF]">.</span>
            </a>
            <p className="text-sm text-gray-500">
              © {currentYear} Parthiv Reddy. All rights reserved.
            </p>
          </div>

          {/* Made With */}
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
            <span>using React & Tailwind</span>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="p-3 bg-white/5 rounded-full hover:bg-[#0066FF]/20 hover:text-[#0066FF] transition-all duration-300 group"
          >
            <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        {/* Quick Links */}
        <div className="mt-8 pt-8 border-t border-white/5">
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-gray-500 hover:text-white transition-colors"
            >
              About
            </a>
            <a
              href="#education"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#education')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-gray-500 hover:text-white transition-colors"
            >
              Education
            </a>
            <a
              href="#skills"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#skills')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-gray-500 hover:text-white transition-colors"
            >
              Skills
            </a>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-gray-500 hover:text-white transition-colors"
            >
              Projects
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-gray-500 hover:text-white transition-colors"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
