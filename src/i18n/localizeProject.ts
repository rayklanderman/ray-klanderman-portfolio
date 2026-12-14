import type { TFunction } from 'i18next';
import type { ArchitectureStep, Challenge, Project, ProjectResult } from '../data/projects';

interface LocalizedCaseStudy {
  problem?: string;
  users?: string;
  built?: string[];
  architecture?: ArchitectureStep[];
  challenges?: Challenge[];
  quality?: string[];
  results?: ProjectResult[];
  limitations?: string[];
}

interface LocalizedProjectFields {
  tagline?: string;
  summary?: string;
  status?: string;
  projectType?: string;
  role?: string;
  event?: string;
  award?: string;
  liveNote?: string;
  proofLabel?: string;
  highlights?: string[];
  caseStudy?: LocalizedCaseStudy;
}

/**
 * Overlays translated project and case-study fields for non-English locales,
 * falling back to the canonical English data for any omitted field.
 */
export function localizeProject(project: Project, t: TFunction, language: string): Project {
  const baseLang = language?.split('-')[0];
  if (!baseLang || baseLang === 'en') return project;

  const raw = t(`projects.items.${project.slug}`, { returnObjects: true });
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return project;

  const tr = raw as LocalizedProjectFields;
  const cs = tr.caseStudy;

  return {
    ...project,
    tagline: tr.tagline ?? project.tagline,
    summary: tr.summary ?? project.summary,
    status: tr.status ?? project.status,
    projectType: tr.projectType ?? project.projectType,
    role: tr.role ?? project.role,
    event: tr.event ?? project.event,
    award: tr.award ?? project.award,
    liveNote: tr.liveNote ?? project.liveNote,
    proof: project.proof
      ? { ...project.proof, label: tr.proofLabel ?? project.proof.label }
      : undefined,
    highlights: Array.isArray(tr.highlights) ? tr.highlights : project.highlights,
    caseStudy: cs
      ? {
          ...project.caseStudy,
          problem: cs.problem ?? project.caseStudy.problem,
          users: cs.users ?? project.caseStudy.users,
          built: Array.isArray(cs.built) ? cs.built : project.caseStudy.built,
          architecture: Array.isArray(cs.architecture) ? cs.architecture : project.caseStudy.architecture,
          challenges: Array.isArray(cs.challenges) ? cs.challenges : project.caseStudy.challenges,
          quality: Array.isArray(cs.quality) ? cs.quality : project.caseStudy.quality,
          results: Array.isArray(cs.results) ? cs.results : project.caseStudy.results,
          limitations: Array.isArray(cs.limitations) ? cs.limitations : project.caseStudy.limitations,
        }
      : project.caseStudy,
  };
}
