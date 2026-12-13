/**
 * Grouped technical skills. Only list tools demonstrated in the project registry,
 * training records or verifiable credentials.
 */

export interface ExpertiseGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export const EXPERTISE: ExpertiseGroup[] = [
  {
    id: 'ai-ml',
    title: 'Applied AI & Machine Learning',
    description: 'LLM applications, agents, multimodal models and classical ML, measured against clear metrics.',
    skills: [
      'LLM APIs (Groq, Mistral, OpenRouter, Gemini, OpenAI)',
      'Multimodal & vision models (Mistral/Pixtral, Groq vision)',
      'Agent orchestration (Vertex AI ADK, FastMCP, multi-agent pipelines)',
      'Model Context Protocol (MCP) server development',
      'Retrieval-grounded generation with citations (Tavily)',
      'Structured outputs and schema validation',
      'OCR (Google ML Kit, Mistral OCR)',
      'Recommender systems (SVD matrix factorisation)',
      'Gradient boosting (LightGBM, XGBoost)',
      'Feature engineering and leakage prevention',
      'Model evaluation (RMSE, ROC-AUC, calibration)',
      'Probability calibration (Platt, isotonic) and bootstrap CI',
      'AutoML and hyperparameter tuning (Optuna)',
      'Cross-validation strategies (StratifiedKFold, GroupKFold, TimeSeriesSplit)',
      'Cost-sensitive decision analytics and profit-based targeting',
      'Probability theory: conditional probabilities, independence, random variables, probabilistic models',
      'Maximum likelihood estimation and gradient ascent',
      'Logistic regression and data splits',
      'Deep learning foundations and AI alignment concepts',
    ],
  },
  {
    id: 'engineering',
    title: 'Software Engineering',
    description: 'Typed, tested web and mobile applications with server-side APIs.',
    skills: [
      'Python',
      'TypeScript',
      'JavaScript',
      'Dart',
      'React',
      'Next.js',
      'Vite',
      'FastAPI',
      'Flutter',
      'Riverpod',
      'Streamlit',
      'REST APIs & webhooks',
      'Progressive Web Apps',
      'JacLang (agent workflows)',
    ],
  },
  {
    id: 'data-cloud',
    title: 'Data & Cloud',
    description: 'Relational data, analytics and managed cloud platforms.',
    skills: [
      'SQL',
      'PostgreSQL',
      'Supabase (Auth, PostgreSQL, Row Level Security)',
      'Redis (Upstash)',
      'Pandas',
      'NumPy',
      'SciPy',
      'Power BI',
      'Tableau',
      'Google Cloud (Cloud Run, Vertex AI, Cloud Build, Cloud Functions, Cloud Storage, Pub/Sub, Firestore, Compute Engine, Load Balancing, GKE, IAM, VPC)',
      'Vercel',
      'Cloudflare Workers',
      'Firebase',
      'Kubernetes fundamentals (KCNA certified)',
      'Docker',
      'Microservices and serverless',
    ],
  },
  {
    id: 'quality',
    title: 'Reliability, Security & Responsible AI',
    description: 'The practices that make AI features safe to put in front of people.',
    skills: [
      'Automated testing (Vitest, Flutter tests, pytest)',
      'CI gates: type check, lint, test, build (GitHub Actions)',
      'Row Level Security & access control',
      'Consent flows & data retention purging',
      'PII scrubbing before AI calls',
      'Rate limits, budget caps, and quota enforcement',
      'Human-in-the-loop review of AI suggestions',
      'Safety guardrails, escalation, and healthcare disclaimers',
      'Accessibility (TalkBack, WCAG, Atkinson Hyperlegible, 200% text scale)',
      'Secure configuration: server-side keys, environment variable management',
      'Path traversal prevention, file validation, artifact integrity',
    ],
  },
  {
    id: 'dev-infra',
    title: 'Developer Infrastructure & Tooling',
    description: 'Packaging, distribution, and tooling for developers and AI assistants.',
    skills: [
      'Python packaging (pyproject.toml, uv, console entry points)',
      'PyPI distribution (devray-datalab-mcp)',
      'MCP server development (FastMCP, stdio transport)',
      'MCP Registry registration (io.github.rayklanderman/devray-datalab-mcp)',
      'Asynchronous job management with cooperative cancellation',
      'Model export with metadata, schema, and library versions',
      'ONNX export (where supported)',
      'Reproducible split manifests with dataset fingerprints',
      'Experiment tracking (SQLite-backed)',
      'Developer documentation and multi-client MCP configuration guides',
    ],
  },
];