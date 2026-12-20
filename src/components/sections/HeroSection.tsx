'use client';

import React from 'react';
import { ArrowRight, BookOpen, Code2, GraduationCap, Mail, Sparkles } from 'lucide-react';
import { SiteSettings } from '@/types';

interface HeroSectionProps {
  settings: SiteSettings;
  showLearningRoadmap: boolean;
  onNavigateSection: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  settings,
  showLearningRoadmap,
  onNavigateSection,
}) => {
  const introduction = settings.bio?.trim()
    || 'I am a software engineering student who enjoys turning ideas into reliable, practical software.';
  const educationSummary = settings.aboutEducationSummary
    || 'I am building a strong foundation in computer science through coursework, projects, and consistent hands-on practice.';
  const engineeringApproach = settings.aboutApproach
    || 'I enjoy understanding how systems work beneath the surface, not just making the visible result work.';

  return (
    <section className="relative isolate space-y-8 overflow-hidden py-8 sm:py-10">
      <div className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full bg-[#007acc]/10 blur-3xl" />

      <div className="relative grid items-center gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(260px,.8fr)] lg:gap-10">
        <div className="space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#313746] bg-[#1e222d] px-3 py-1.5 text-xs font-mono text-gray-300">
            <span className="h-2 w-2 rounded-full bg-[#23a55a]" />
            <span>{settings.currentStatus || 'Building and learning'}</span>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#38bdf8]">
              {settings.role || 'Software Engineering Student'}
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {settings.name}
              <span className="text-[#38bdf8]">.</span>
            </h1>
            {settings.subtitle && (
              <p className="text-sm font-mono text-gray-400 sm:text-base">{settings.subtitle}</p>
            )}
          </div>

          <div className="border-l-2 border-[#007acc] pl-4">
            <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#38bdf8]">About & foundations</p>
            <h2 className="mt-1 text-lg font-bold text-white">{settings.aboutTitle || 'A Little About Me'}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-300">{introduction}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigateSection('projects')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#007acc] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#006bb3]"
            >
              <Code2 className="h-4 w-4" />
              <span>Explore projects</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('contact')}
              className="inline-flex items-center gap-2 rounded-lg border border-[#383a42] bg-[#202228] px-4 py-2.5 text-xs font-medium text-gray-200 transition-colors hover:border-[#38bdf8]/50 hover:text-white"
            >
              <Mail className="h-4 w-4 text-[#38bdf8]" />
              <span>Get in touch</span>
            </button>
            {showLearningRoadmap && (
              <button
                type="button"
                onClick={() => onNavigateSection('learning')}
                className="inline-flex items-center gap-2 px-2 py-2.5 text-xs text-gray-400 transition-colors hover:text-white"
              >
                <BookOpen className="h-4 w-4 text-[#23a55a]" />
                <span>Learning roadmap</span>
              </button>
            )}
          </div>
        </div>

        <div className="mx-auto w-full max-w-sm lg:ml-auto">
          <div className="rounded-2xl border border-[#30333d] bg-red-500/10 p-4 shadow-xl">
            <div className="mx-auto flex h-[280px] w-[280px] items-center justify-center overflow-hidden rounded-full border border-red-500/60 bg-red-500/10 p-3 sm:h-[320px] sm:w-[320px]">
              {settings.profilePhoto ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={settings.profilePhoto}
                  alt={settings.name || 'Profile photo'}
                  className="max-h-full max-w-full object-contain"
                />
              ) : (
                <span className="font-sans text-6xl font-bold text-[#38bdf8]">
                  {(settings.name || 'AP').split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-[#30333d] bg-[#18191d] p-5">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-[#38bdf8]" />
            <h3 className="text-xs font-mono font-semibold uppercase tracking-wide text-gray-200">Currently studying</h3>
          </div>
          <h4 className="mt-3 text-sm font-bold text-white">{settings.degree || 'Computer Science Engineering'}</h4>
          <p className="mt-1 text-xs font-mono text-[#38bdf8]">{settings.university}</p>
          <p className="mt-1 text-xs text-gray-400">{settings.year}</p>
          <p className="mt-3 text-xs leading-5 text-gray-300">{educationSummary}</p>

          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#282a32] pt-3">
            {[
              { label: 'Overall CGPA', value: settings.cgpaOverall || settings.cgpa },
              { label: 'Semester 1', value: settings.cgpaFirstSem },
              { label: 'Semester 2', value: settings.cgpaSecondSem },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-sm font-bold text-white">{item.value || '—'}</p>
                <p className="mt-1 text-[9px] font-mono uppercase tracking-wide text-gray-500">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#30333d] bg-[#18191d] p-5">
          <div className="mb-3 flex items-center gap-2 text-[#f0b232]">
            <Sparkles className="h-4 w-4" />
            <h3 className="text-xs font-mono font-semibold uppercase tracking-wide text-gray-200">My engineering approach</h3>
          </div>
          <p className="text-sm leading-6 text-gray-300">{engineeringApproach}</p>
        </div>
      </div>
    </section>
  );
};
