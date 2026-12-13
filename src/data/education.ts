export interface EducationRecord {
  id: string;
  title: string;
  institution: string;
  kind: 'degree' | 'diploma';
  status: 'inProgress' | 'completed';
  started?: string;
  expected?: string;
  completed?: string;
  distinction?: { average: number };
  snapshot?: { at: string; gpa: number; scale: number; creditsEarned: number; creditsRequired: number };
}

export const EDUCATION: readonly EducationRecord[] = [
  {
    id: 'uopeople',
    title: 'Bachelor of Science in Computer Science',
    institution: 'University of the People',
    kind: 'degree',
    status: 'inProgress',
    started: '2025-09',
    expected: '2028-10',
    snapshot: { at: '2026-09', gpa: 3.98, scale: 4, creditsEarned: 57, creditsRequired: 120 },
  },
  {
    id: 'mua',
    title: 'Diploma in Information and Communication Technology',
    institution: 'Management University of Africa',
    kind: 'diploma',
    status: 'completed',
    completed: '2024',
    distinction: { average: 73.36 },
  },
];
