import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Award, Users, Calendar, MapPin, CheckCircle2, HeartPulse, GraduationCap, Sparkles } from 'lucide-react';

const iconMap = {
  HeartPulse,
  GraduationCap,
  Users
};

export default function Leadership() {
  const { leadership } = portfolioData;

  return (
    <section id="leadership" className="py-20 bg-slate-100/50 dark:bg-slate-900/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 text-xs font-semibold uppercase tracking-wider border border-indigo-100 dark:border-indigo-900/50">
            <Users className="w-3.5 h-3.5" />
            <span>Community & Impact</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Leadership & Extracurriculars
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            Guiding student initiatives, fostering STEM education, and building community-driven programs.
          </p>
        </div>

        {/* Leadership Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {leadership.map((item, idx) => {
            const Icon = iconMap[item.icon] || Users;
            return (
              <div
                key={idx}
                className="glass-card rounded-3xl p-7 sm:p-8 border border-slate-200/80 dark:border-slate-800/80 hover:border-indigo-500/50 dark:hover:border-indigo-500/50 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-cyan-500 text-white flex items-center justify-center shadow-md shadow-indigo-500/20">
                      <Icon className="w-6 h-6" />
                    </div>

                    <div className="flex flex-col items-end">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                        {item.badge}
                      </span>
                      <div className="inline-flex items-center space-x-1 text-xs text-slate-500 dark:text-slate-400 mt-1.5">
                        <Calendar className="w-3 h-3" />
                        <span>{item.period}</span>
                      </div>
                    </div>
                  </div>

                  {/* Title & Organization */}
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                    {item.role}
                  </h3>
                  <div className="flex items-center space-x-2 text-xs sm:text-sm font-semibold text-indigo-600 dark:text-indigo-400 mb-4">
                    <span>{item.organization}</span>
                    <span>•</span>
                    <span className="text-slate-500 dark:text-slate-400 font-normal flex items-center">
                      <MapPin className="w-3 h-3 mr-1" />
                      {item.location}
                    </span>
                  </div>

                  {/* Bullet Highlights */}
                  <div className="space-y-3 pt-2">
                    {item.points.map((point, pIdx) => (
                      <div key={pIdx} className="flex items-start space-x-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer tag */}
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono">Leadership Track</span>
                  <span className="text-indigo-500 font-semibold">Active Initiative</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
