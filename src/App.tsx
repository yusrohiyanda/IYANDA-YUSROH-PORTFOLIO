import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import ContactSection from './components/ContactSection';
import ImageWithFallback from './components/ImageWithFallback';
import Navbar from './components/Navbar';
import ProjectModal from './components/ProjectModal';
import {
  ABOUT_PARAGRAPHS,
  COLLABORATION_INTERESTS,
  COLLABORATOR_AUDIENCE,
  CORE_VALUES,
  CREDENTIAL_GROUPS,
  DOMAINS,
  HERO_HIGHLIGHTS,
  INNOVATION_INTERESTS,
  PROFILE,
  PROJECTS,
  RESEARCH_INTERESTS,
  SERVICES,
  SKILL_GROUPS,
  WORKING_STYLES,
  type CredentialGroup,
  type ProjectItem,
  type SkillGroup,
} from './data/portfolioData';

type SkillFilter = 'all' | SkillGroup['id'];

const MARQUEE_ITEMS = [
  'Nursing and Healthcare',
  'Public Health Promotion',
  'Mobile App Development',
  'UI/UX Design',
  'Responsible AI',
  'Community Wellbeing',
];

export default function App() {
  const [activeCredentialId, setActiveCredentialId] =
    useState<CredentialGroup['id']>('education');
  const [activeSkillFilter, setActiveSkillFilter] = useState<SkillFilter>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const activeCredential =
    CREDENTIAL_GROUPS.find((g) => g.id === activeCredentialId) ?? CREDENTIAL_GROUPS[0];

  const visibleSkillGroups =
    activeSkillFilter === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === activeSkillFilter);

  const xpressitProject = PROJECTS[0];
  const tutorProject = PROJECTS[1];
  const healtheaseProject = PROJECTS[2];
  const safeherProject = PROJECTS[3];
  const additionalProject = PROJECTS[4];

  return (
    <div id="top" className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-10 pb-14 sm:pt-16 sm:pb-20 bg-slate-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left Column: Brief Editorial Hierarchy */}
              <div className="lg:col-span-7 flex flex-col justify-between py-2 sm:py-4 space-y-10">
                <div className="space-y-6">
                  <p className="text-sm font-medium text-teal-800 tracking-wide">
                    {PROFILE.tagline} · {PROFILE.location}
                  </p>

                  <div className="space-y-3">
                    <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.05] text-slate-900">
                      {PROFILE.name}
                    </h1>
                    <p className="font-serif italic text-xl sm:text-2xl text-slate-700 leading-snug">
                      {PROFILE.roles.join(' · ')}
                    </p>
                  </div>

                  <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-lg">
                    {PROFILE.heroSummary}
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex flex-wrap items-center gap-3.5">
                    <a
                      href="#projects"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-teal-800 hover:bg-teal-900 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                    >
                      <span>Explore Projects</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>

                    <a
                      href="#contact"
                      className="px-5 py-2.5 text-sm font-medium text-slate-800 hover:text-slate-950 border border-slate-300 bg-white hover:bg-slate-100/70 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                    >
                      Get in Touch
                    </a>
                  </div>

                  <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="hover:text-teal-800 transition-colors"
                    >
                      Email
                    </a>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-teal-800 transition-colors"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-teal-800" aria-hidden="true" />
                    </a>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-teal-800 transition-colors"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-teal-800" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: Studio Portrait Hero Picture */}
              <div className="lg:col-span-5">
                <div className="aspect-square max-w-md mx-auto lg:max-w-none rounded-2xl overflow-hidden border border-slate-200 bg-black shadow-sm">
                  <ImageWithFallback
                    src="/assets/aistudio/WhatsApp_Image_2026-11-29_at_8.20.36_AM_44d69092.jpeg"
                    alt="Portrait of Iyanda Yusroh Opeyemi, Nursing Student, Mobile App Developer, and UI/UX Designer"
                    title="Iyanda Yusroh Opeyemi"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Summary Strip Below Hero Split */}
            <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 border border-slate-200 rounded-2xl overflow-hidden">
              {HERO_HIGHLIGHTS.map((item) => (
                <div key={item.label} className="bg-white px-5 py-4 sm:px-6 sm:py-5">
                  <p className="text-xs font-medium text-slate-500 mb-1">
                    {item.label}
                  </p>
                  <p className="text-sm font-semibold text-slate-900 leading-snug">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Subtle Editorial Marquee Divider */}
        <div
          aria-hidden="true"
          className="border-y border-slate-200 bg-white py-3.5 overflow-hidden"
        >
          <div className="animate-marquee text-xs sm:text-sm font-medium text-slate-500">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-6 px-3">
                {MARQUEE_ITEMS.map((item) => (
                  <span key={`${dup}-${item}`} className="flex items-center gap-6 whitespace-nowrap">
                    <span>{item}</span>
                    <span className="text-teal-700/60">·</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Section 01: About Me, Education, Experience & Achievements */}
        <section id="about" className="py-20 sm:py-24 bg-slate-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Column: Narrative Biography & Values */}
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-3">
                  <p className="text-sm font-medium text-teal-800">
                    01. About Me
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
                    Grounded in public health and nursing, building thoughtful digital tools.
                  </h2>
                </div>

                <div className="space-y-4 text-base text-slate-600 leading-relaxed">
                  {ABOUT_PARAGRAPHS.map((para, index) => (
                    <p key={index}>{para}</p>
                  ))}
                </div>

                <div className="pt-4 border-t border-slate-200 space-y-2">
                  <p className="text-xs font-medium text-slate-500">
                    Guiding Principles
                  </p>
                  <p className="text-sm font-medium text-slate-800 leading-relaxed">
                    {CORE_VALUES.join(' · ')}
                  </p>
                </div>
              </div>

              {/* Right Column: Interactive Credentials, Experience & Achievements */}
              <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-slate-900">
                    Education, Experience & Recognition
                  </h3>

                  <div
                    role="tablist"
                    aria-label="Credentials and milestones"
                    className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg"
                  >
                    {CREDENTIAL_GROUPS.map((group) => {
                      const isActive = group.id === activeCredentialId;
                      return (
                        <button
                          key={group.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveCredentialId(group.id)}
                          className={`flex-1 px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-teal-700 ${
                            isActive
                              ? 'bg-white text-slate-900 shadow-xs'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {group.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div role="tabpanel" className="divide-y divide-slate-200">
                  {activeCredential.entries.map((entry) => (
                    <div key={entry.category} className="py-5 first:pt-1 last:pb-0 space-y-3">
                      <h4 className="text-sm font-semibold text-teal-800">
                        {entry.category}
                      </h4>
                      <ul className="space-y-2.5 text-sm sm:text-base text-slate-700">
                        {entry.items.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="text-slate-400 select-none" aria-hidden="true">
                              —
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <p className="pt-4 border-t border-slate-200 text-xs sm:text-sm text-slate-500 leading-relaxed">
                  Valuing continuous growth across technology, design, healthcare practice, and community public health outreach.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 02: Professional Domains & Skills Matrix */}
        <section id="domains" className="py-20 sm:py-24 bg-white border-t border-slate-200">
          <div className="max-w-6xl mx-auto px-6 space-y-16">
            {/* Domains Header & Grid */}
            <div className="space-y-10">
              <div className="max-w-2xl space-y-3">
                <p className="text-sm font-medium text-teal-800">
                  02. Professional Domains & Skills
                </p>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
                  Five interconnected areas shaping my clinical and technical practice.
                </h2>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {DOMAINS.map((domain) => (
                  <article
                    key={domain.id}
                    className="p-6 rounded-2xl border border-slate-200 bg-slate-50/50 flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-3">
                      <span className="font-mono text-xs font-medium text-teal-800 tabular-nums">
                        {domain.index}.
                      </span>
                      <h3 className="text-lg font-semibold text-slate-900">
                        {domain.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {domain.summary}
                      </p>
                    </div>

                    <p className="pt-4 border-t border-slate-200 text-xs font-medium text-slate-500">
                      {domain.focusAreas.join(' · ')}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            {/* Filterable Skills & Technologies Directory */}
            <div className="pt-12 border-t border-slate-200 space-y-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="space-y-2 max-w-xl">
                  <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
                    Skills and Technologies
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {PROFILE.developmentLevel}
                  </p>
                </div>

                {/* Filter Tabs */}
                <div
                  role="group"
                  aria-label="Filter skills by category"
                  className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start"
                >
                  <button
                    type="button"
                    onClick={() => setActiveSkillFilter('all')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      activeSkillFilter === 'all'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    All Skills
                  </button>
                  {SKILL_GROUPS.map((group) => (
                    <button
                      key={group.id}
                      type="button"
                      onClick={() => setActiveSkillFilter(group.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        activeSkillFilter === group.id
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {group.label.split(' and ')[0]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {visibleSkillGroups.map((group) => (
                  <div
                    key={group.id}
                    className="p-6 rounded-2xl border border-slate-200 bg-white space-y-4"
                  >
                    <h4 className="text-sm font-semibold text-slate-900 pb-3 border-b border-slate-200">
                      {group.label}
                    </h4>
                    <ul className="space-y-2 text-sm text-slate-700">
                      {group.items.map((skill) => (
                        <li key={skill} className="leading-snug">
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 03: Projects and Case Studies */}
        <section id="projects" className="py-20 sm:py-24 bg-slate-50 border-t border-slate-200">
          <div className="max-w-6xl mx-auto px-6 space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="max-w-2xl space-y-3">
                <p className="text-sm font-medium text-teal-800">
                  03. Projects and Case Studies
                </p>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
                  Selected mobile, interface, and educational software work.
                </h2>
              </div>
              <p className="text-sm text-slate-500">
                Select any project to inspect details
              </p>
            </div>

            {/* Bento Showcase Grid */}
            <div className="grid lg:grid-cols-12 gap-6">
              {/* Featured Project 1: XPRESSIT */}
              <article className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
                <a
                  href={xpressitProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${xpressitProject.title} live website`}
                  className="block aspect-4/3 bg-slate-100 border-b border-slate-200 overflow-hidden group"
                >
                  <ImageWithFallback
                    src={xpressitProject.imageUrl || ''}
                    alt={xpressitProject.imageAlt || xpressitProject.title}
                    title={xpressitProject.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </a>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <p className="text-xs font-medium text-slate-500">
                      {xpressitProject.index} · {xpressitProject.role}
                    </p>
                    <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
                      <a
                        href={xpressitProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:text-teal-800 transition-colors"
                      >
                        <span>
                          {xpressitProject.title} — {xpressitProject.subtitle}
                        </span>
                        <ArrowUpRight className="w-5 h-5 shrink-0 text-teal-800" aria-hidden="true" />
                      </a>
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {xpressitProject.summary}
                    </p>
                    <p className="text-xs font-medium text-slate-500 pt-1">
                      {xpressitProject.technologies.join(' · ')}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                    {xpressitProject.liveUrl && (
                      <a
                        href={xpressitProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-teal-800 hover:bg-teal-900 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                      >
                        <span>Visit Live Project</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(xpressitProject)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-teal-800 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      <span>View Case Study</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>

              {/* Featured Project 2: Educational Video Tutor App */}
              <article className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
                <a
                  href={tutorProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${tutorProject.title} live website`}
                  className="block aspect-4/3 bg-slate-100 border-b border-slate-200 overflow-hidden group"
                >
                  <ImageWithFallback
                    src={tutorProject.imageUrl || ''}
                    alt={tutorProject.imageAlt || tutorProject.title}
                    title={tutorProject.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </a>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <p className="text-xs font-medium text-slate-500">
                      {tutorProject.index} · {tutorProject.role}
                    </p>
                    <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
                      <a
                        href={tutorProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:text-teal-800 transition-colors"
                      >
                        <span>{tutorProject.title}</span>
                        <ArrowUpRight className="w-5 h-5 shrink-0 text-teal-800" aria-hidden="true" />
                      </a>
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {tutorProject.summary}
                    </p>
                    <p className="text-xs font-medium text-slate-500 pt-1">
                      {tutorProject.technologies.join(' · ')}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                    {tutorProject.liveUrl && (
                      <a
                        href={tutorProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-teal-800 hover:bg-teal-900 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                      >
                        <span>Visit Live Project</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(tutorProject)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-teal-800 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      <span>View Case Study</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>

              {/* Featured Project 3: HealthEase */}
              <article className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
                <button
                  type="button"
                  onClick={() => setSelectedProject(healtheaseProject)}
                  aria-label={`Inspect ${healtheaseProject.title} case study`}
                  className="block w-full text-left aspect-4/3 bg-slate-100 border-b border-slate-200 overflow-hidden group cursor-pointer"
                >
                  <ImageWithFallback
                    src={healtheaseProject.imageUrl || ''}
                    alt={healtheaseProject.imageAlt || healtheaseProject.title}
                    title={healtheaseProject.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <p className="text-xs font-medium text-slate-500">
                      {healtheaseProject.index} · {healtheaseProject.role}
                    </p>
                    <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(healtheaseProject)}
                        className="text-left hover:text-teal-800 transition-colors cursor-pointer"
                      >
                        {healtheaseProject.title} — {healtheaseProject.subtitle}
                      </button>
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {healtheaseProject.summary}
                    </p>
                    <p className="text-xs font-medium text-slate-500 pt-1">
                      {healtheaseProject.technologies.join(' · ')}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(healtheaseProject)}
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-900 border border-slate-300 bg-white hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                    >
                      <span>View Case Study</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-800 hover:text-teal-950 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      <span>GitHub ({PROFILE.githubHandle})</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>

              {/* Featured Project 4: SafeHer */}
              <article className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
                <button
                  type="button"
                  onClick={() => setSelectedProject(safeherProject)}
                  aria-label={`Inspect ${safeherProject.title} case study`}
                  className="block w-full text-left aspect-4/3 bg-slate-100 border-b border-slate-200 overflow-hidden group cursor-pointer"
                >
                  <ImageWithFallback
                    src={safeherProject.imageUrl || ''}
                    alt={safeherProject.imageAlt || safeherProject.title}
                    title={safeherProject.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <p className="text-xs font-medium text-slate-500">
                      {safeherProject.index} · {safeherProject.role}
                    </p>
                    <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(safeherProject)}
                        className="text-left hover:text-teal-800 transition-colors cursor-pointer"
                      >
                        {safeherProject.title} — {safeherProject.subtitle}
                      </button>
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {safeherProject.summary}
                    </p>
                    <p className="text-xs font-medium text-slate-500 pt-1">
                      {safeherProject.technologies.join(' · ')}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(safeherProject)}
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-900 border border-slate-300 bg-white hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                    >
                      <span>View Case Study</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-800 hover:text-teal-950 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      <span>GitHub ({PROFILE.githubHandle})</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>

              {/* Project 5: Additional Software & Design Projects */}
              <article className="lg:col-span-12 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <p className="text-xs font-medium text-slate-500">
                    {additionalProject.index} · {additionalProject.role}
                  </p>
                  <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
                    {additionalProject.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {additionalProject.summary}
                  </p>
                  <p className="text-xs font-medium text-slate-500">
                    {additionalProject.technologies.join(' · ')}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(additionalProject)}
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-900 border border-slate-300 bg-white hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                    >
                      <span>Explore Concept Scope</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-800 hover:text-teal-950 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      <span>View More on GitHub</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Intentional architectural inline SVG wireframe showcase (slot 3 beyond photo cards) */}
                <div className="lg:col-span-5">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
                    <svg
                      viewBox="0 0 360 170"
                      className="w-full h-auto"
                      role="img"
                      aria-label="Wireframe schematic of healthcare and educational mobile interface modules"
                    >
                      <rect
                        x="8"
                        y="10"
                        width="104"
                        height="150"
                        rx="12"
                        fill="#FFFFFF"
                        stroke="#CBD5E1"
                        strokeWidth="1.5"
                      />
                      <rect x="20" y="24" width="44" height="6" rx="3" fill="#0F766E" />
                      <rect x="20" y="38" width="80" height="30" rx="6" fill="#F1F5F9" />
                      <rect x="20" y="76" width="80" height="10" rx="3" fill="#E2E8F0" />
                      <rect x="20" y="92" width="60" height="8" rx="3" fill="#E2E8F0" />
                      <rect x="20" y="114" width="80" height="28" rx="6" fill="#CCFBF1" />

                      <rect
                        x="132"
                        y="18"
                        width="220"
                        height="60"
                        rx="10"
                        fill="#FFFFFF"
                        stroke="#CBD5E1"
                        strokeWidth="1.5"
                      />
                      <circle cx="156" cy="48" r="12" fill="#CCFBF1" />
                      <rect x="178" y="36" width="98" height="8" rx="3" fill="#0F172A" />
                      <rect x="178" y="51" width="144" height="6" rx="3" fill="#94A3B8" />

                      <rect
                        x="132"
                        y="92"
                        width="220"
                        height="60"
                        rx="10"
                        fill="#FFFFFF"
                        stroke="#CBD5E1"
                        strokeWidth="1.5"
                      />
                      <circle cx="156" cy="122" r="12" fill="#E2E8F0" />
                      <rect x="178" y="110" width="112" height="8" rx="3" fill="#0F172A" />
                      <rect x="178" y="125" width="132" height="6" rx="3" fill="#94A3B8" />
                    </svg>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Section 04: Research, Innovation, Services & Collaboration */}
        <section className="py-20 sm:py-24 bg-white border-t border-slate-200">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
              {/* Research & Innovation */}
              <div id="research" className="lg:col-span-6 space-y-8">
                <div className="space-y-3">
                  <p className="text-sm font-medium text-teal-800">
                    04. Research & Innovation
                  </p>
                  <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
                    Connecting clinical insight with accessible digital design.
                  </h2>
                  <p className="text-base text-slate-600 leading-relaxed">
                    I am currently exploring research topics and working toward developing written research, with a long-term goal of contributing to accessible and user-friendly healthcare design.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-slate-900">
                      Research Interests
                    </h3>
                    <ul className="space-y-2 text-sm text-slate-700">
                      {RESEARCH_INTERESTS.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="text-teal-800" aria-hidden="true">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-slate-900">
                      Innovation Interests
                    </h3>
                    <ul className="space-y-2 text-sm text-slate-700">
                      {INNOVATION_INTERESTS.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="text-teal-800" aria-hidden="true">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Services & Collaboration */}
              <div
                id="services"
                className="lg:col-span-6 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-8"
              >
                <div className="space-y-2">
                  <p className="text-sm font-medium text-teal-800">
                    Services & Collaboration
                  </p>
                  <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
                    How we can work together
                  </h3>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-slate-900">
                      Services Offered
                    </h4>
                    <ul className="space-y-2 text-sm text-slate-700">
                      {SERVICES.map((service) => (
                        <li key={service} className="flex items-start gap-2">
                          <span className="text-teal-800" aria-hidden="true">
                            —
                          </span>
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-slate-900">
                      Collaboration Focus
                    </h4>
                    <ul className="space-y-2 text-sm text-slate-700">
                      {COLLABORATION_INTERESTS.map((interest) => (
                        <li key={interest} className="flex items-start gap-2">
                          <span className="text-teal-800" aria-hidden="true">
                            —
                          </span>
                          <span>{interest}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-200 space-y-3">
                  <div>
                    <p className="text-xs font-medium text-slate-500 mb-1">
                      Open Working Styles
                    </p>
                    <p className="text-sm font-medium text-slate-800">
                      {WORKING_STYLES.join(' · ')}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-slate-500 mb-1">
                      Open to Partnering With
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {COLLABORATOR_AUDIENCE.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 05: Contact & Closing Statement */}
        <ContactSection />
      </main>

      {/* Clean Minimal Footer */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-white">
              {PROFILE.name}
            </p>
            <p className="text-xs text-slate-400">
              {PROFILE.tagline} · {PROFILE.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#domains" className="hover:text-white transition-colors">
              Domains
            </a>
            <a href="#projects" className="hover:text-white transition-colors">
              Projects
            </a>
            <a href="#research" className="hover:text-white transition-colors">
              Research
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
            <span className="text-slate-700" aria-hidden="true">
              |
            </span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-white transition-colors"
            >
              Email
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
