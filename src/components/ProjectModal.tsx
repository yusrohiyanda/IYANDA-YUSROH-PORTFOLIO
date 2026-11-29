import { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { PROFILE, type ProjectItem } from '../data/portfolioData';
import ImageWithFallback from './ImageWithFallback';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-slate-200">
          <div className="min-w-0">
            <p className="text-xs font-medium text-teal-800">
              Case Study {project.index} · {project.role}
            </p>
            <h3
              id="project-modal-title"
              className="text-lg font-semibold text-slate-900 truncate"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study details"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {project.imageUrl && (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 aspect-4/3">
              <ImageWithFallback
                src={project.imageUrl}
                alt={project.imageAlt || project.title}
                title={project.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="space-y-3">
            <h4 className="font-serif text-2xl font-normal text-slate-900">
              {project.subtitle}
            </h4>
            <p className="text-base text-slate-700 leading-relaxed">
              {project.summary}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200 space-y-3">
            <h5 className="text-sm font-semibold text-slate-900">
              Overview & Approach
            </h5>
            {project.details.map((paragraph, idx) => (
              <p key={idx} className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-200 grid sm:grid-cols-2 gap-6">
            <div>
              <h5 className="text-sm font-semibold text-slate-900 mb-3">
                Key Features Explored
              </h5>
              <ul className="space-y-2 text-sm text-slate-700">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <span className="text-teal-800 font-semibold" aria-hidden="true">
                      —
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="text-sm font-semibold text-slate-900 mb-3">
                Technologies & Tools
              </h5>
              <p className="text-sm text-slate-700 leading-relaxed">
                {project.technologies.join(' · ')}
              </p>
            </div>
          </div>

          <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-teal-800 hover:bg-teal-900 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                <span>Visit Live Project</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            ) : (
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-teal-800 hover:bg-teal-900 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                <span>View on GitHub ({PROFILE.githubHandle})</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
