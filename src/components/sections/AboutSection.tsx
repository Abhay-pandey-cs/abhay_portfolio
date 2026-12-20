'use client';

import React from 'react';
import { ArrowRight, GraduationCap, Sparkles } from 'lucide-react';
import { SiteSettings } from '@/types';

interface AboutSectionProps {
  settings: SiteSettings;
  showLearningRoadmap: boolean;
  onNavigateSection?: (sectionId: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ settings, showLearningRoadmap, onNavigateSection }) => {
  const educationSummary = settings.aboutEducationSummary || 'I am building a strong foundation in computer science through coursework, projects, and consistent hands-on practice.';
  const approach = settings.aboutApproach || 'I enjoy understanding how systems work beneath the surface, not just making the visible result work.';
  const introduction = settings.bio?.trim()
    || 'I am a software engineering student who enjoys turning ideas into reliable, practical software.';

  return (
    <section className="py-8 sm:py-10 space-y-6">
      <div className="space-y-1.5">
        <p className="text-xs font-mono text-[#7dd3fc]">ABOUT & FOUNDATIONS</p>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
          {settings.aboutTitle || 'A Little About Me'}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,.85fr)]">
        <div className="rounded-2xl border border-[#30333d] bg-[#18191d] p-6 sm:p-8">
          <p className="max-w-2xl font-sans text-[15px] leading-7 text-[#d1d5db] sm:text-base">
            {introduction}
          </p>

          <div className="mt-7 grid grid-cols-3 gap-3 border-t border-[#2b2e36] pt-5">
            <div>
              <p className="text-lg font-bold text-white">{settings.cgpaOverall || settings.cgpa || '—'}</p>
              <p className="mt-1 text-[10px] font-mono uppercase tracking-wide text-gray-500">Overall CGPA</p>
            </div>
            <div>
              <p className="text-lg font-bold text-white">{settings.cgpaFirstSem || '—'}</p>
              <p className="mt-1 text-[10px] font-mono uppercase tracking-wide text-gray-500">Semester 1</p>
            </div>
            <div>
              <p className="text-lg font-bold text-white">{settings.cgpaSecondSem || '—'}</p>
              <p className="mt-1 text-[10px] font-mono uppercase tracking-wide text-gray-500">Semester 2</p>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl border border-[#30333d] bg-[#18191d] p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl border border-[#007acc]/30 bg-[#007acc]/10 p-2.5 text-[#38bdf8]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] font-mono uppercase tracking-wide text-gray-500">Currently studying</p>
                <h3 className="mt-1 text-sm font-bold text-white">{settings.degree}</h3>
              </div>
            </div>
            <p className="mt-4 text-sm font-mono text-[#38bdf8]">{settings.university}</p>
            <p className="mt-1 text-xs text-gray-400">{settings.year}</p>
            <p className="mt-4 text-sm leading-6 text-gray-300">{educationSummary}</p>
          </div>

          <div className="rounded-2xl border border-[#30333d] bg-[#18191d] p-5">
            <div className="mb-3 flex items-center gap-2 text-[#f0b232]">
              <Sparkles className="h-4 w-4" />
              <h3 className="text-xs font-mono font-semibold">My engineering approach</h3>
            </div>
            <p className="text-sm leading-6 text-gray-300">{approach}</p>
            {showLearningRoadmap && onNavigateSection && (
              <button
                type="button"
                onClick={() => onNavigateSection('learning')}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono text-[#38bdf8] transition-colors hover:text-white"
              >
                <span>See what I am learning</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
