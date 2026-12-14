import { formatProfileDate, formatProfileRange } from './profileDates.js';

const ISSUERS = {
  google: 'Google Cloud',
  linux: 'The Linux Foundation',
  oracle: 'Oracle',
  stanford: 'Stanford University',
  worldquant: 'WorldQuant University',
  mckinsey: 'McKinsey.org',
  alx: 'ALX Africa',
  plp: 'Power Learn Project',
  tokyo: 'Matsuo Lab, University of Tokyo',
  ouk: 'Open University of Kenya and BCS Technology International',
  anthropic: 'Claude Academy',
  microsoft: 'Microsoft Elevate',
  aws: 'Amazon Web Services Training and Certification',
  ibm: 'IBM SkillsBuild',
} as const;

export type CredentialProvider = keyof typeof ISSUERS;
export type CredentialKind = 'certification' | 'programme' | 'course' | 'badge';
export type CredentialStatus = 'certified' | 'completed' | 'earned' | 'projectDocumented';

export interface CredentialRecord {
  id: string;
  title: string;
  provider: CredentialProvider;
  kind: CredentialKind;
  status: CredentialStatus;
  issuer?: string;
  issued?: string;
  expires?: string;
  started?: string;
  completed?: string;
  credentialId?: string;
  badge?: string;
  url?: string;
  portfolioUrl?: string;
  relatedProject?: string;
  asset?: string;
  thumbnail?: 'kcna' | 'oracle' | 'stanford' | 'google-skill' | 'claude-academy';
  primary?: boolean;
}

const credly = (id: string) => 'https://www.credly.com/badges/' + id;
const claudeAcademy = (id: string) => 'https://academy.claude.com/verify/' + id;

export const CREDENTIALS: readonly CredentialRecord[] = [
  {
    id: 'google_pca', title: 'Professional Cloud Architect Certification', provider: 'google',
    kind: 'certification', status: 'certified', issued: '2026-07-15', expires: '2028-07-15',
    url: credly('1eb3782a-a4cf-42b9-859c-80ab36498448'), asset: 'Professional Cloud Architect Certification.png',
  },
  {
    id: 'linux_kcna', title: 'KCNA: Kubernetes and Cloud Native Associate', provider: 'linux',
    kind: 'certification', status: 'certified', issued: '2026-04-25', expires: '2028-04-25',
    url: credly('565da7e7-3a27-4327-a1d8-af11b3e62362'), asset: 'KCNA-Kubernetes and Cloud Native Associate.png',
    thumbnail: 'kcna',
  },
  {
    id: 'oracle_cloud', title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate', provider: 'oracle',
    kind: 'certification', status: 'certified', issued: '2025-10-30', expires: '2027-10-30',
    url: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=7418DAC9DB558E4572B75960D015FF4F8AC815414D000F75011C3391E0103A33',
    asset: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate.png',
    thumbnail: 'oracle',
  },
  {
    id: 'stanford_pai', title: 'Probability for AI', provider: 'stanford', issuer: 'Stanford University, Stanford Engineering',
    kind: 'programme', status: 'completed', primary: true, started: '2026-10-12', completed: '2026-11-23',
    credentialId: 'x90tlv', badge: 'Final Project', url: 'https://pai.stanford.edu/pai1/certificate/x90tlv',
    portfolioUrl: 'https://pai.stanford.edu/pai1/portfolio/vkT4Pq7wygeZK6dn3nSriEKgOXG3',
    asset: 'stanford-engineering.png', thumbnail: 'stanford',
  },
  {
    id: 'worldquant_data_science', title: 'Applied Data Science Lab', provider: 'worldquant', kind: 'programme',
    status: 'completed', primary: true, issued: '2026-01-25',
    url: credly('cbb48521-41dd-48bc-aa53-78e0037762d2'), asset: 'Applied Data Science Lab.png',
  },
  {
    id: 'mckinsey_forward', title: 'McKinsey.org Forward Program', provider: 'mckinsey', kind: 'programme',
    status: 'completed', primary: true, issued: '2026-06-23',
    url: credly('446ab0ba-2de5-49c4-9434-3930ab276aaf'), asset: 'McKinsey.org Forward Program.png',
  },
  {
    id: 'code_in_place', title: 'Code in Place', provider: 'stanford', kind: 'programme', status: 'completed',
    url: 'https://codeinplace.stanford.edu/cip4/certificate/3dk398',
  },
  {
    id: 'tokyo_gci', title: 'GCI World 2026', provider: 'tokyo', kind: 'programme', status: 'projectDocumented',
    relatedProject: 'profit-targeted-churn-retention',
  },
  {
    id: 'power_learn_software', title: 'Software Development — Certificate of Achievement', provider: 'plp',
    kind: 'programme', status: 'completed', completed: '2024-12',
    url: 'https://academy.powerlearnprojectafrica.org/verify-cert/9eddc6f0-9948-4823-8be9-37f58b84615b',
    asset: 'Power Learn Project Africa Certificate.png',
  },
  {
    id: 'ouk_generative_ai', title: 'Building Generative AI Applications', provider: 'ouk', kind: 'programme',
    status: 'completed', issued: '2026-02-21', asset: 'BCS Generative AI.jpg',
    url: 'https://somas.ouk.ac.ke/mod/customcert/verify_certificate.php?code=ICaIFl00uF&qrcode=1&contextid=236583',
  },
  {
    id: 'alx_founder_academy', title: 'Founder Academy — Certificate of Completion', provider: 'alx',
    kind: 'programme', status: 'completed', issued: '2026-11-21',
    url: 'https://ehub.alxafrica.com/certificates/verify/f30a5653-6b20-45a8-9763-c8b2e18fc30c',
    asset: 'alx-founder-academy-certificate.png',
  },
  {
    id: 'alx_data_engineering', title: 'ALX Data Engineering', provider: 'alx',
    kind: 'programme', status: 'completed', issued: '2026-08-14',
    url: 'https://ehub.alxafrica.com/certificates/verify/34e6b258-2539-4e83-9fa5-2895df268dd9',
    asset: 'alx-data-engineering-certificate.png',
  },
  {
    id: 'alx_machine_learning', title: 'ALX Machine Learning', provider: 'alx', kind: 'programme', status: 'completed',
    completed: '2026-04-17', issued: '2026-04-24', url: 'https://savanna.alxafrica.com/certificates/6x9eYLcJSX',
    asset: 'Machine-learning-certificate-raymond-klanderman(ALX).png',
  },
  {
    id: 'alx_data_science', title: 'ALX Data Science', provider: 'alx', kind: 'programme', status: 'completed',
    completed: '2026-04-17', issued: '2026-04-26', url: 'https://savanna.alxafrica.com/certificates/SyMGmT28z7',
    asset: 'Data-science-certificate-raymond-klanderman(ALX).png',
  },
  {
    id: 'alx_data_analytics', title: 'ALX Data Analytics', provider: 'alx', kind: 'programme', status: 'completed',
    completed: '2025-09-22', issued: '2025-09-26', url: 'https://savanna.alxafrica.com/certificates/pFP5Lfm3xY',
    asset: 'Data-analytics-certificate-raymond-klanderman(ALX).png',
  },
  {
    id: 'alx_professional_development', title: 'ALX Professional Foundations', provider: 'alx',
    kind: 'course', status: 'completed', issued: '2025-06-03',
    url: 'https://savanna.alxafrica.com/certificates/BpHFxLJh3Y',
    asset: 'alx-professional-foundations-certificate.png',
  },
  {
    id: 'anthropic_fluency', title: 'AI Fluency: Framework and foundations', provider: 'anthropic',
    kind: 'course', status: 'completed', issued: '2026-12-01',
    url: claudeAcademy('c7fd3f1a872accf867ea78e5191e7e20'), asset: 'claude-academy-badge-ai-fluency-framework-foundations.jpg',
    thumbnail: 'claude-academy',
  },
  {
    id: 'anthropic_claude_code', title: 'Claude Code 101', provider: 'anthropic',
    kind: 'course', status: 'completed', issued: '2026-12-01',
    url: claudeAcademy('d0b47e3b6d330db3a27855b7c688bc87'), asset: 'claude-academy-badge-claude-code-101.jpg',
    thumbnail: 'claude-academy',
  },
  {
    id: 'anthropic_claude', title: 'Claude 101', provider: 'anthropic',
    kind: 'course', status: 'completed', issued: '2026-12-01',
    url: claudeAcademy('434378b4e291164ab6fc0b0bb6aaac67'), asset: 'claude-academy-badge-claude-101.jpg',
    thumbnail: 'claude-academy',
  },
  {
    id: 'anthropic_api', title: 'Building with the Claude API', provider: 'anthropic',
    kind: 'course', status: 'completed', issued: '2026-08-21',
    url: claudeAcademy('a28c9517a84194e0490ea84d7dd61bc5'), asset: 'claude-academy-badge-building-with-the-claude-api.jpg',
    thumbnail: 'claude-academy',
  },
  {
    id: 'anthropic_capabilities', title: 'AI capabilities and limitations', provider: 'anthropic',
    kind: 'course', status: 'completed', issued: '2026-08-21',
    url: claudeAcademy('f1ea2cfe67245febb9b9fcbd0be4c524'), asset: 'claude-academy-badge-ai-capabilities-and-limitations.jpg',
    thumbnail: 'claude-academy',
  },
  {
    id: 'anthropic_builders', title: 'AI Fluency for builders', provider: 'anthropic',
    kind: 'course', status: 'completed', issued: '2026-08-21',
    url: claudeAcademy('e94c64dd6d0063eaf67c7226ffbbcf94'), asset: 'claude-academy-badge-ai-fluency-for-builders.jpg',
    thumbnail: 'claude-academy',
  },
  {
    id: 'google_serverless', title: 'Develop Serverless Applications on Cloud Run Skill Badge', provider: 'google',
    kind: 'badge', status: 'earned', issued: '2026-05-10', url: credly('73edee26-ef2f-43f0-af95-6dfdb2be093a'),
    asset: 'Develop Serverless Applications on Cloud Run Skill Badge.png',
    thumbnail: 'google-skill',
  },
  {
    id: 'google_load_balancing', title: 'Implement Load Balancing on Compute Engine Skill Badge', provider: 'google',
    kind: 'badge', status: 'earned', issued: '2026-05-10', url: credly('7457688a-1576-4065-9e49-e4506d94b40a'),
    asset: 'Implement Load Balancing on Compute Engine Skill Badge.png',
    thumbnail: 'google-skill',
  },
  {
    id: 'google_adk', title: 'Engineer AI Agents with Agent Development Kit (ADK)', provider: 'google', kind: 'badge',
    status: 'earned', issued: '2026-05-07', url: credly('3495f598-449d-47c6-9321-6378f27f86a6'),
    asset: 'Engineer AI Agents with Agent Development Kit (ADK).png',
    thumbnail: 'google-skill',
  },
  {
    id: 'google_security', title: 'Implement Cloud Security Fundamentals on Google Cloud Skill Badge', provider: 'google',
    kind: 'badge', status: 'earned', issued: '2026-05-07', url: credly('e1413ed3-f5e6-44c8-979e-426a1a0bc42f'),
    asset: 'Implement Cloud Security Fundamentals on Google Cloud Skill Badge.png',
    thumbnail: 'google-skill',
  },
  {
    id: 'google_app_dev_env', title: 'Set Up an App Dev Environment on Google Cloud Skill Badge', provider: 'google',
    kind: 'badge', status: 'earned', issued: '2026-05-07', url: credly('80fb5417-b117-4789-878f-c154e6685892'),
    asset: 'Set Up an App Dev Environment on Google Cloud Skill Badge.png',
    thumbnail: 'google-skill',
  },
  {
    id: 'google_prompt_design', title: 'Prompt Design in Vertex AI Skill Badge', provider: 'google', kind: 'badge',
    status: 'earned', issued: '2024-11-01', url: credly('c05f7979-d999-4b37-a1cd-9c566e2c0a40'), asset: 'Prompt Design in Vertex AI Skill Badge.png',
    thumbnail: 'google-skill',
  },
  {
    id: 'linux_lfs250', title: 'LFS250: Kubernetes and Cloud Native Essentials', provider: 'linux', kind: 'course',
    status: 'completed', issued: '2026-03-23', url: credly('e266ef63-cdbe-42c5-bdeb-aec0b47bb523'),
    asset: 'LFS250 Kubernetes and Cloud Native Essentials.png',
  },
  {
    id: 'ibm_granite', title: 'Code Generation and Optimization Using IBM Granite', provider: 'ibm', kind: 'badge',
    status: 'earned', issued: '2025-11-10', url: credly('c5dcd4da-3757-4893-945b-50ca7d025ec2'),
    asset: 'Code Generation and Optimization Using IBM Granite.png',
  },
  {
    id: 'microsoft_ai_skills', title: 'AI Skills badge 2025-26', provider: 'microsoft', kind: 'badge', status: 'earned',
    issued: '2025-11-05', url: credly('26b4ec5b-a305-4ab4-ba6b-8be05e7d1856'), asset: 'Microsoft Elevate AI Skills Badge 2025-26.png',
  },
  {
    id: 'aws_educate_genai', title: 'AWS Educate Introduction to Generative AI - Training Badge', provider: 'aws', kind: 'badge',
    status: 'earned', issued: '2025-09-09', url: credly('d6a0ac7a-2275-4b4b-b2b7-66b1e2b2ee73'),
    asset: 'AWS Educate Introduction to Generative AI - Training Badge.png',
  },
  {
    id: 'aws_educate_ml', title: 'AWS Educate Machine Learning Foundations - Training Badge', provider: 'aws', kind: 'badge',
    status: 'earned', issued: '2025-09-09', url: credly('bcc32848-a45f-4aff-87f4-2aa53ace81e8'),
    asset: 'AWS Educate Machine Learning Foundations - Training Badge.png',
  },
  {
    id: 'ibm_data_fundamentals', title: 'Data Fundamentals', provider: 'ibm', kind: 'badge', status: 'earned',
    issued: '2024-10-30', url: credly('9951d70b-194f-44b8-91af-ee174cc73483'), asset: 'IBM SkillsBuild Data Fundamentals.png',
  },
  {
    id: 'ibm_cybersecurity_fundamentals', title: 'Cybersecurity Fundamentals', provider: 'ibm', kind: 'badge', status: 'earned',
    issued: '2024-10-14', url: credly('1b491137-814a-4f22-b67e-c4ea05586626'), asset: 'IBM SkillsBuild Cybersecurity Fundamentals.png',
  },
];

export const credentialIssuer = (record: CredentialRecord) => record.issuer ?? ISSUERS[record.provider];

export const credentialPeriod = (record: CredentialRecord, locale: string) => {
  if (record.started && record.completed) return formatProfileRange(record.started, record.completed, locale);
  const date = record.completed ?? record.issued;
  return date ? formatProfileDate(date, locale) : undefined;
};
