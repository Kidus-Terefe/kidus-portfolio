import React, { useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';
import { X, Printer, Download, Mail, Phone, MapPin, Globe, Github, Linkedin, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ResumeViewer({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
    setTimeout(() => {
      window.print();
    }, 300);
  };

  const { personal, education, skills, projects, leadership } = portfolioData;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto bg-slate-950/80 backdrop-blur-md animate-fade-in">
      {/* Backdrop click */}
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 z-10 max-h-[92vh] flex flex-col">
        
        {/* Modal Top Action Bar */}
        <div className="no-print p-4 sm:px-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/60 rounded-t-3xl">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-sm text-slate-800 dark:text-slate-200">
              Interactive Resume Preview
            </span>
            <span className="text-xs text-slate-500 font-mono hidden sm:inline">
              (ATS-Optimized)
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-sm transition-all"
              title="Print or Save as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Printable Resume Sheet */}
        <div className="overflow-y-auto p-6 sm:p-10 text-slate-900 dark:text-slate-100 font-sans" id="printable-resume">
          
          {/* Header */}
          <div className="text-center border-b pb-4 mb-6 border-slate-300 dark:border-slate-700">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white uppercase">
              {personal.name}
            </h1>
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mt-0.5">
              {personal.title}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-600 dark:text-slate-400 mt-2">
              <span>{personal.location}</span>
              <span>|</span>
              <a href={`tel:${personal.phone}`} className="hover:underline">{personal.phone}</a>
              <span>|</span>
              <a href={`mailto:${personal.email}`} className="hover:underline">{personal.email}</a>
              <span>|</span>
              <a href={personal.linkedin} target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline">LinkedIn</a>
              <span>|</span>
              <a href={personal.github} target="_blank" rel="noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline">GitHub</a>
            </div>
          </div>

          {/* Section: Education */}
          <div className="mb-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400 border-b border-indigo-200 dark:border-indigo-800 pb-1 mb-3">
              Education
            </h2>
            
            <div className="space-y-3">
              <div>
                <div className="flex justify-between items-baseline text-xs sm:text-sm font-bold">
                  <span>VISION ACADEMY</span>
                  <span className="text-xs font-normal text-slate-500">Sept 2020 – Aug 2024</span>
                </div>
                <div className="text-xs text-slate-700 dark:text-slate-300 font-medium">
                  High School Diploma
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400 pl-4 mt-0.5">
                  • 4.0 GPA | Valedictorian
                </div>
              </div>

              <div>
                <div className="flex justify-between items-baseline text-xs sm:text-sm font-bold">
                  <span>ADDIS ABABA UNIVERSITY</span>
                  <span className="text-xs font-normal text-slate-500">Oct 2024 – Present</span>
                </div>
                <div className="text-xs text-slate-700 dark:text-slate-300 font-medium">
                  B.Sc. Software Engineering
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400 pl-4 mt-0.5">
                  • Expected Graduation: 2029
                </div>
              </div>
            </div>
          </div>

          {/* Section: Technical Skills */}
          <div className="mb-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400 border-b border-indigo-200 dark:border-indigo-800 pb-1 mb-3">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs">
              <div>
                <span className="font-bold">• Languages:</span> Java, C++, SQL, JavaScript
              </div>
              <div>
                <span className="font-bold">• Database:</span> MySQL, MongoDB
              </div>
              <div>
                <span className="font-bold">• Frontend:</span> HTML, CSS, React.js
              </div>
              <div>
                <span className="font-bold">• Tools/Technologies:</span> Git, GitHub, Cisco Networking
              </div>
            </div>
          </div>

          {/* Section: Projects */}
          <div className="mb-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400 border-b border-indigo-200 dark:border-indigo-800 pb-1 mb-3">
              Projects
            </h2>

            <div className="space-y-4">
              {/* Project 1 */}
              <div>
                <div className="flex justify-between items-baseline text-xs sm:text-sm font-bold">
                  <span>Dormitory Management System <span className="font-normal text-xs text-slate-500">| Java, MySQL | Addis Ababa University</span></span>
                  <span className="text-xs font-normal text-slate-500">Feb 2026</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-xs text-slate-600 dark:text-slate-300 pl-2 mt-1">
                  <li>Developed role-based workflows for Students, Admins, and Owners with application approval, building allocation, and account management.</li>
                  <li>Implemented MySQL data management for students, applications, messages, announcements, and user records.</li>
                  <li>Applied Java OOP principles using encapsulation, abstraction, interfaces, and repository-based data access.</li>
                </ul>
              </div>

              {/* Project 2 */}
              <div>
                <div className="flex justify-between items-baseline text-xs sm:text-sm font-bold">
                  <span>Sitota Gifting Platform <span className="font-normal text-xs text-slate-500">| AI, Full-Stack | ALX Ethiopia</span></span>
                  <span className="text-xs font-normal text-slate-500">June 2026</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-xs text-slate-600 dark:text-slate-300 pl-2 mt-1">
                  <li>Collaborated with 6 teammates to design an AI-powered corporate gifting platform for personalized product and bundle ordering.</li>
                  <li>Designed bulk gifting workflows with CSV recipient import, automated address collection, scheduling, and order tracking.</li>
                  <li>Architected an AI preview pipeline combining natural-language prompts, structured inputs, product imagery, and automated quality checks.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Section: Relevant Coursework */}
          <div className="mb-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400 border-b border-indigo-200 dark:border-indigo-800 pb-1 mb-2">
              Relevant Coursework
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Object-Oriented Programming, Data Structures & Algorithms, Database Systems, Software Engineering
            </p>
          </div>

          {/* Section: Leadership & Extracurriculars */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400 border-b border-indigo-200 dark:border-indigo-800 pb-1 mb-3">
              Leadership & Extracurriculars
            </h2>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between items-baseline text-xs sm:text-sm font-bold">
                  <span>Medical Club Founder & Social Media Head</span>
                  <span className="text-xs font-normal text-slate-500">July 2023 – Aug 2024</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-xs text-slate-600 dark:text-slate-300 pl-2 mt-1">
                  <li>Led a team of 50+ students in organizing health campaigns and events.</li>
                  <li>Coordinated field trips and guest speakers with hospitals and research centers.</li>
                </ul>
              </div>

              <div>
                <div className="flex justify-between items-baseline text-xs sm:text-sm font-bold">
                  <span>Learning Commence — Educator</span>
                  <span className="text-xs font-normal text-slate-500">Jan 2024 – July 2024</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-xs text-slate-600 dark:text-slate-300 pl-2 mt-1">
                  <li>Tutored students in mathematics and science, adapting explanations to improve understanding and problem-solving.</li>
                  <li>Managed recurring teaching responsibilities alongside academic commitments and deadlines.</li>
                </ul>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
