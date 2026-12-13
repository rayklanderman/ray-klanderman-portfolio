/**
 * Professional history. Roles and training are kept in separate lists so that
 * programmes are never presented as salaried employment. Dates are as reconciled
 * with the owner; do not extend them without evidence.
 */

export interface ExperienceEntry {
  id: string;
  title: string;
  organisation: string;
  /** Nature of the engagement, e.g. "Contract". Omitted when not confirmed. */
  engagement?: string;
  period: string;
  location?: string;
  summary?: string;
  highlights?: string[];
  /** Slugs of related projects in the project registry. */
  relatedProjects?: string[];
}

export const ROLES: ExperienceEntry[] = [
  {
    id: 'devray',
    title: 'Software & AI Engineer',
    organisation: 'DevRay / AIHealth Labs',
    engagement: 'Freelance / independent',
    period: '2024 – Present',
    location: 'Nairobi, Kenya',
    summary:
      'I design, build and run my own AI and software products, from data model and backend to interface, testing and deployment. Full ownership of the software development lifecycle: architecture, implementation, data engineering, model evaluation, security, automated testing, and deployment.',
    highlights: [
      'Founder and lead engineer of AI Health Chat, a multilingual health-information assistant in public beta (5 languages, web PWA + WhatsApp, 144 tests passing).',
      'Published DevRay DataLab MCP: local-first MCP server for data science and ML (27 tools, PyPI v0.3.4, MCP Registry, 31 tests, 4 MCP client integrations).',
      'Built and deployed web, mobile and multi-agent systems including TutaLearn (CBC learning platform), Sauti Mtaani Nairobi (civic feedback platform), EyeSense (accessibility prototype), Luminae (5-agent research analysis), and AutoResearcher (7-agent Vertex AI ADK capstone).',
      'Applied ML research: Movie Recommendation Project (~10M ratings, RMSE 1.21→0.82), Profit-Targeted Churn Retention (~100k records, ROC-AUC 0.698, modelled $49.5k/month profit), GPT-2 targeted parameter editing (1,536/124.4M params), Bank Marketing calibration (41k records, gap 23.27→18.26 pp).',
      'Cloud & DevOps: Google Cloud Professional Cloud Architect certified; Vercel, Supabase, Cloudflare Workers, Redis, CI/CD with GitHub Actions.',
      'Quality & responsible AI: RLS, consent flows, PII scrubbing, budget caps, human-in-the-loop, accessibility (TalkBack/WCAG), automated test suites.',
    ],
    relatedProjects: ['devray-datalab-mcp', 'ai-health-chat', 'tutalearn', 'sauti-mtaani-nairobi', 'eyesense', 'luminae', 'autoresearcher', 'movie-recommendation', 'profit-targeted-churn-retention', 'gpt2-rewriting', 'bank-marketing-calibration'],
  },
  {
    id: 'pap',
    title: 'Media Specialist',
    organisation: 'Pan-African Parliament',
    engagement: 'Contract',
    period: '2025',
    location: 'Midrand, South Africa',
    summary:
      'Parliamentary media and digital technology. Developed a Flutter-based Android and iOS application prototype with livestream integration and mobile information architecture. Collaborated with institutional stakeholders.',
    highlights: [
      'Flutter-based Android and iOS application prototype for parliamentary information access.',
      'Livestream integration for parliamentary sessions.',
      'Mobile information architecture and stakeholder collaboration.',
      'Distinction: independently developed prototype contribution; not an officially commissioned or deployed parliamentary system.',
    ],
    relatedProjects: [],
  },
  {
    id: 'nwr',
    title: 'Digital Media Specialist',
    organisation: 'Office of the Nairobi Woman Representative',
    period: '2017 – 2024',
    location: 'Nairobi, Kenya',
    summary:
      'Digital systems, livestreaming, media technology, stakeholder communication, and digital platform development. Built Sauti Mtaani Nairobi as a civic engagement platform for this office.',
    highlights: [
      'Digital media and communications for the Office of the Nairobi Woman Representative (Hon. Esther Passaris).',
      'Livestreaming and media technology operations.',
      'Stakeholder communication and digital platform development.',
      'Transferable technical experience in digital systems applied to later engineering work.',
      'Note: This was a digital media specialist role, not a formal software engineering position.',
    ],
    relatedProjects: ['sauti-mtaani-nairobi'],
  },
];

export const TRAINING: ExperienceEntry[] = [
  {
    id: 'uopeople',
    title: 'BSc Computer Science',
    organisation: 'University of the People (UoPeople)',
    engagement: 'Degree programme',
    period: '2025 – Expected Oct 2028',
    location: 'Online',
    summary:
      'Cumulative GPA 3.98; 57 of 120 credits earned (as of September 2026). President\'s List, Term 6. Current term (Nov 2026): Software Engineering 1, Data Structures, Globalization and World Literature.',
    highlights: [
      'Cumulative GPA 3.98; 57/120 credits earned (Sep 2026).',
      'President\'s List, Term 6.',
      'Expected completion: October 2028.',
    ],
    relatedProjects: [],
  },
  {
    id: 'mua',
    title: 'Diploma in ICT',
    organisation: 'Management University of Africa (MUA)',
    engagement: 'Diploma programme',
    period: '2021 – 2024',
    location: 'Nairobi, Kenya',
    summary:
      'Graduated with Distinction. Focus on software development and IT infrastructure.',
    highlights: [
      'Graduated with Distinction.',
      'Focus on software development and IT infrastructure.',
    ],
    relatedProjects: [],
  },
  {
    id: 'stanford_pai',
    title: 'Stanford Probability for AI',
    organisation: 'Stanford University, Stanford Engineering',
    engagement: 'Certificate of Completion (non-credit programme)',
    period: 'Oct 12 – Nov 23, 2026',
    location: 'Online',
    summary:
      'Completed Stanford Engineering\'s Probability for AI programme, based on material from Stanford CS109. Developed mathematical and computational foundations in probability, probabilistic modelling, maximum likelihood estimation, logistic regression, deep learning and AI alignment. Attended at least five live sections, completed every assigned lesson, and submitted a final project verified by course staff. Earned the Final Project badge. Credential ID: x90tlv.',
    highlights: [
      'Certificate of Completion: https://pai.stanford.edu/pai1/certificate/x90tlv',
      'Project Portfolio: https://pai.stanford.edu/pai1/portfolio/vkT4Pq7wygeZK6dn3nSriEKgOXG3',
      'Instructor: Christopher James Piech, Assistant Professor of Computer Science, Stanford University.',
      'Advisor: Mehran Sahami, Department Chair of Computer Science, Stanford University.',
      'Curriculum: probability and conditional probabilities, independence, random variables and probabilistic models, gradient ascent and maximum likelihood, logistic regression and data splits, inside an LLM and deep learning, AI alignment.',
      'Final Project badge earned; attended 5+ live sections; all lessons completed; final project verified by course staff.',
      'Note: Non-credit programme; not a Stanford degree.',
    ],
    relatedProjects: ['gpt2-rewriting', 'bank-marketing-calibration'],
  },
  {
    id: 'tokyo_gci',
    title: 'GCI World 2026 (Matsuo-Iwasawa Lab)',
    organisation: 'University of Tokyo',
    engagement: 'Research programme / final assignment',
    period: '2026',
    location: 'Online / Tokyo, Japan',
    summary:
      'GCI World 2026 Winter final assignment. Profit-Targeted Churn Retention: ~100k telecom records, 113 features, LightGBM/XGBoost, ROC-AUC 0.698, modelled net profit ~$49.5k/month per 100k customers, ROI 74%, sensitivity analysis, proposed randomised pilot.',
    highlights: [
      'Final assignment: Profit-Targeted Churn Retention (applied ML with decision analytics).',
      '~100k records, 113 features, LightGBM/XGBoost, ROC-AUC 0.698 (95% bootstrap CI 0.691–0.705).',
      'Modelled base case: ~$49.5k/month net profit per 100k customers, ROI 74%.',
      'Sensitivity analysis; proposed 8-week randomised pilot for true save rate measurement.',
    ],
    relatedProjects: ['profit-targeted-churn-retention'],
  },
  {
    id: 'alx',
    title: 'Data Science Apprenticeship',
    organisation: 'ALX Africa',
    engagement: 'Training programme',
    period: '2025 – 2026',
    summary:
      'Practical training and project work in Python, SQL, machine learning, analytics and model evaluation. Optional final project: Movie Recommendation Project (hybrid SVD + LightGBM on ~10M ratings, public-leaderboard RMSE 0.82).',
    highlights: [
      'Programme highlight: built a hybrid recommender (LightGBM on SVD matrix factorisation, 10M ratings) reaching a public-leaderboard RMSE of 0.82 in a community prediction competition.',
      'Includes Data Analytics, Python, and Machine Learning certificates.',
    ],
    relatedProjects: ['movie-recommendation'],
  },
  {
    id: 'plp',
    title: 'Software Development Training',
    organisation: 'Power Learn Project',
    engagement: 'Training programme',
    period: '2024',
    summary: '16-week programme covering Python, web development, databases and Dart/Flutter.',
    highlights: [
      '1st place at the Class of 2024 graduate hackathon with the AI health assistant that grew into AI Health Chat.',
    ],
    relatedProjects: ['ai-health-chat'],
  },
  {
    id: 'code_in_place',
    title: 'Code in Place: Introduction to Programming with Python',
    organisation: 'Stanford University',
    engagement: 'Course',
    period: '2024',
    summary: 'Introductory Python programming course from Stanford University. Completed the diagnostic assessment and final project.',
    highlights: [
      'Introductory Python programming course from Stanford University.',
      'Completed the diagnostic assessment and final project.',
    ],
    relatedProjects: [],
  },
  {
    id: 'worldquant_ds',
    title: 'Applied Data Science Lab',
    organisation: 'WorldQuant University',
    engagement: 'Training programme',
    period: 'Jan 2026',
    summary: 'Advanced data analysis and machine learning techniques. Real-world data science project implementation.',
    highlights: [
      'Eight end-to-end data science projects covering the full ML pipeline.',
    ],
    relatedProjects: [],
  },
  {
    id: 'worldquant_cv',
    title: 'Applied AI Lab: Deep Learning for Computer Vision',
    organisation: 'WorldQuant University',
    engagement: 'Training programme',
    period: '2025 – Present',
    summary: 'Deep learning and computer vision techniques. Applied computer-vision projects.',
    highlights: [
      'In progress.',
    ],
    relatedProjects: [],
  },
  {
    id: 'linux_kcna',
    title: 'LFS250: Kubernetes and Cloud Native Essentials',
    organisation: 'The Linux Foundation',
    engagement: 'Training course',
    period: '2025',
    summary: 'Understanding of cloud native architecture and container orchestration, Kubernetes architecture, observability and application delivery with CI/CD and GitOps tools.',
    highlights: [
      'KCNA certification achieved.',
    ],
    relatedProjects: [],
  },
  {
    id: 'google_cloud_certs',
    title: 'Google Cloud Certifications & Skill Badges',
    organisation: 'Google Cloud',
    engagement: 'Certifications & skill badges',
    period: '2023 – Present',
    summary: 'Professional Cloud Architect (certified, expires Jul 2028); 27 skill badges (Silver League) across Cloud Run, Cloud Build, Cloud Functions, Cloud Storage, Pub/Sub, IAM, Security, GKE, Vertex AI, Prompt Design, MLOps, Serverless, Load Balancing, App Dev Environment.',
    highlights: [
      'Professional Cloud Architect (certified).',
      '27 skill badges, Silver League, 20,106 points.',
    ],
    relatedProjects: [],
  },
  {
    id: 'oracle_ai',
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    organisation: 'Oracle',
    engagement: 'Certification',
    period: '2025',
    summary: 'Foundational AI/ML concepts and practical applications within OCI, including generative AI, LLMs, and OCI AI services.',
    highlights: [
      'Certified AI Foundations Associate (expires Oct 2027).',
    ],
    relatedProjects: [],
  },
  {
    id: 'ibm_skills',
    title: 'IBM SkillsBuild Certifications',
    organisation: 'IBM SkillsBuild',
    engagement: 'Certifications',
    period: '2025',
    summary: 'Data Fundamentals; Cybersecurity Fundamentals.',
    highlights: [
      'Data Fundamentals certificate.',
      'Cybersecurity Fundamentals certificate.',
    ],
    relatedProjects: [],
  },
  {
    id: 'mckinsey_forward',
    title: 'McKinsey.org Forward Program',
    organisation: 'McKinsey.org',
    engagement: 'Online learning programme',
    period: '2025',
    summary: 'McKinsey approach to problem-solving, effective communication, adaptable mindsets and habits, and a foundational digital toolkit.',
    highlights: [
      'Completed Forward online learning program.',
    ],
    relatedProjects: [],
  },
  {
    id: 'aws_educate',
    title: 'AWS Educate Training Badges',
    organisation: 'Amazon Web Services (AWS)',
    engagement: 'Training badges',
    period: '2025',
    summary: 'Introduction to Generative AI; Machine Learning Foundations.',
    highlights: [
      'Generative AI training badge.',
      'ML Foundations training badge.',
    ],
    relatedProjects: [],
  },
  {
    id: 'bcs_genai',
    title: 'BCS Foundation Certificate in Generative AI',
    organisation: 'BCS, The Chartered Institute for IT',
    engagement: 'Certification',
    period: '2025',
    summary: 'Foundational knowledge of Generative AI principles, applications, and ethical considerations.',
    highlights: [
      'Foundation Certificate in Generative AI.',
    ],
    relatedProjects: [],
  },
  {
    id: 'anthropic_fluency',
    title: 'Anthropic AI Fluency Framework & Foundations',
    organisation: 'Anthropic',
    engagement: 'Course completion',
    period: '2025',
    summary: 'Fundamental AI concepts, LLM basics, and AI fluency.',
    highlights: [
      'AI Fluency Framework & Foundations completed.',
    ],
    relatedProjects: [],
  },
  {
    id: 'microsoft_ai',
    title: 'Microsoft Elevate AI Skills Badge 2025-26',
    organisation: 'Microsoft Elevate',
    engagement: 'Skill badge',
    period: '2025-26',
    summary: 'Cumulative achievement across AI learning experiences using Microsoft Copilot and Copilot Studio.',
    highlights: [
      'AI Skills Badge 2025-26.',
    ],
    relatedProjects: [],
  },
  {
    id: 'google_adk',
    title: 'Engineer AI Agents with Agent Development Kit (ADK)',
    organisation: 'Google Cloud',
    engagement: 'Skill badge',
    period: '2025',
    summary: 'Building AI agents with the Agent Development Kit (ADK).',
    highlights: [
      'Google Cloud skill badge for ADK.',
    ],
    relatedProjects: ['autoresearcher'],
  },
];