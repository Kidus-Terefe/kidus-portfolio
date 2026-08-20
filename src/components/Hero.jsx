import React, { useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';
import { 
  ArrowRight, 
  FileText, 
  Mail, 
  MapPin, 
  Phone, 
  Github, 
  Linkedin, 
  Sparkles, 
  GraduationCap, 
  Layers, 
  Award,
  Download
} from 'lucide-react';

export default function Hero({ onOpenResume }) {
  const { personal, education } = portfolioData;

  const taglines = [
    "Full-Stack Web & AI Platforms",
    "Java, MySQL & Relational Architectures",
    "Software Engineering @ Addis Ababa University",
    "4.0 GPA Valedictorian & Tech Innovator"
  ];

  const [currentTaglineIndex, setCurrentTaglineIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentFullText = taglines[currentTaglineIndex];
    let typingSpeed = isDeleting ? 30 : 60;

    if (!isDeleting && charIndex === currentFullText.length) {
      // Pause before deleting
      const timeout = setTimeout(() => setIsDeleting(true), 2200);
      return () => clearTimeout(timeout);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setCurrentTaglineIndex((prev) => (prev + 1) % taglines.length);
      return;
    }

    const timeout = setTimeout(() => {
      setDisplayedText(
        isDeleting 
          ? currentFullText.substring(0, charIndex - 1)
          : currentFullText.substring(0, charIndex + 1)
      );
      setCharIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, currentTaglineIndex]);

  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 bg-grid-pattern overflow-hidden">
      {/* Ambient background glow orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-500/15 dark:bg-indigo-600/15 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse-slow"></div>
      <div className="absolute top-1/3 right-10 w-72 h-72 bg-cyan-500/10 dark:bg-cyan-500/15 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-purple-500/10 dark:bg-purple-500/15 rounded-full blur-3xl pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col items-center text-center space-y-6">
          
          {/* Status Badge */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 shadow-sm animate-fade-in">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-semibold tracking-wide text-emerald-800 dark:text-emerald-300">
              {personal.availableFor}
            </span>
          </div>

          {/* Name & Title */}
          <div className="space-y-3 max-w-4xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Hi, I'm <span className="text-gradient">{personal.name}</span>
            </h1>
            
            <div className="h-10 sm:h-12 flex items-center justify-center">
              <p className="text-lg sm:text-xl md:text-2xl font-mono text-indigo-600 dark:text-indigo-400 font-medium">
                {displayedText}
                <span className="animate-pulse">|</span>
              </p>
            </div>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed pt-2">
              {personal.bio}
            </p>
          </div>

          {/* Location & Quick Contact Pills */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-md bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60">
              <MapPin className="w-3.5 h-3.5 text-indigo-500" />
              <span>{personal.location}</span>
            </div>
            <a 
              href={`mailto:${personal.email}`}
              className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-md bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-indigo-500" />
              <span>{personal.email}</span>
            </a>
            <a 
              href={`tel:${personal.phone}`}
              className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-md bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-indigo-500" />
              <span>{personal.phone}</span>
            </a>
          </div>

          {/* CTAs & Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-4">
            <a
              href="#projects"
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5 transition-all"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              onClick={onOpenResume}
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-semibold text-sm border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow hover:-translate-y-0.5 transition-all"
            >
              <FileText className="w-4 h-4 text-indigo-500" />
              <span>Interactive Resume</span>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-slate-100 dark:bg-slate-800/60 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-sm border border-slate-200/80 dark:border-slate-700/60 transition-all"
            >
              <Mail className="w-4 h-4 text-cyan-500" />
              <span>Get In Touch</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-4 pt-2">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition-all hover:scale-110"
              aria-label="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition-all hover:scale-110"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>

          {/* Feature Highlight Metric Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-4xl pt-8">
            <div className="glass-card p-5 rounded-2xl flex items-center space-x-4 text-left">
              <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">Education</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">B.Sc. Software Engineering</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Addis Ababa University (2024–2029)</p>
              </div>
            </div>

            <div className="glass-card p-5 rounded-2xl flex items-center space-x-4 text-left">
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider">Academic Honors</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">4.0 GPA | Valedictorian</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Vision Academy (2020–2024)</p>
              </div>
            </div>

            <div className="glass-card p-5 rounded-2xl flex items-center space-x-4 text-left">
              <div className="p-3 rounded-xl bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider">Core Stacks</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">Java, React, SQL & AI</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Full-Stack & Systems Architecture</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
