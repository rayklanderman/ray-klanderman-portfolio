/**
 * Canonical project registry.
 *
 * Content rules (see README "Content sources"):
 * - Facts come from the owner-supplied project briefs and the portfolio's previous records.
 * - Every metric carries a `source` label (e.g. "README-reported", "Public leaderboard").
 * - Private repositories keep their URL out of the UI: `repo.visibility === 'private'`
 *   renders a "Source private" label, never a link.
 * - Never add a live URL, APK, award or metric that has not been confirmed.
 */

export type ProjectCategory = 'ai' | 'ml' | 'web' | 'mobile' | 'civic';

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  ai: 'Applied AI & Agents',
  ml: 'Machine Learning & Data',
  web: 'Web & SaaS',
  mobile: 'Mobile & Accessibility',
  civic: 'Civic & Social Impact',
};

export const CATEGORY_ORDER: ProjectCategory[] = ['ai', 'ml', 'web', 'mobile', 'civic'];

export type RepoVisibility = 'public' | 'private' | 'unknown';

export interface ProjectRepo {
  visibility: RepoVisibility;
  /** Only set for public repositories. */
  url?: string;
}

export interface ProjectResult {
  label: string;
  value: string;
  /** Where the figure comes from, shown next to it. */
  source: string;
}

/** The single strongest piece of evidence, shown prominently on cards and case studies. */
export interface ProjectProof {
  /** Short and scannable, e.g. "RMSE 0.82". */
  value: string;
  /** Context and source, e.g. "Down from 1.21 · Kaggle public leaderboard". */
  label: string;
}

export interface ArchitectureStep {
  step: string;
  detail: string;
}

export interface Challenge {
  title: string;
  detail: string;
}

export interface CaseStudy {
  problem: string;
  users: string;
  built: string[];
  architecture?: ArchitectureStep[];
  challenges?: Challenge[];
  quality?: string[];
  results?: ProjectResult[];
  limitations: string[];
}

export interface Project {
  slug: string;
  name: string;
  /** One line, shown under the name. */
  tagline: string;
  /** Two or three sentences, shown on cards and as the meta description. */
  summary: string;
  categories: ProjectCategory[];
  featured: boolean;
  order: number;
  /** Honest status label, e.g. "Public beta", "Mobile prototype". */
  status: string;
  /** Nature of the work: independent product, hackathon entry, course capstone, etc. */
  projectType: string;
  /** My role on the project, shown on cards and case studies. */
  role: string;
  years?: string;
  event?: string;
  award?: string;
  liveUrl?: string;
  /** Short note shown next to the live link, e.g. that sign-in is required. */
  liveNote?: string;
  videoUrl?: string;
  repo: ProjectRepo;
  techStack: string[];
  /** Up to four tags for the featured card; defaults to the first entries of techStack. */
  cardTags?: string[];
  /** Required for featured projects. Must restate a fact documented elsewhere in the entry. */
  proof?: ProjectProof;
  /** Engineering highlights, listed on the case-study page. */
  highlights: string[];
  caseStudy: CaseStudy;
}

export const PROJECTS: Project[] = [
  {
    slug: 'devray-datalab-mcp',
    name: 'DevRay DataLab MCP',
    tagline: 'Local-first MCP server for dataset analysis, preprocessing, and machine learning model training',
    summary:
      'A published, local-first Model Context Protocol (MCP) server that enables MCP-compatible AI assistants to perform structured data analysis and machine-learning workflows entirely on the user\'s machine. Distributed as a Python package on PyPI and registered in the MCP Registry. Supports 27 MCP tools covering dataset inspection, data-quality analysis, preprocessing, asynchronous model-training jobs, AutoML with hyperparameter tuning, leakage-aware cross-validation, protected holdout evaluation, model comparison, ONNX export, and prediction.',
    categories: ['ai', 'ml'],
    featured: true,
    order: 1,
    status: 'Published package (v0.3.4)',
    projectType: 'Open-source developer infrastructure',
    role: 'Sole author & maintainer',
    years: '2025 – present',
    liveUrl: 'https://pypi.org/project/devray-datalab-mcp/',
    videoUrl: 'https://youtu.be/G3-JgHckzjw',
    repo: { visibility: 'public', url: 'https://github.com/rayklanderman/devray-datalab-mcp' },
    techStack: [
      'Python 3.11+',
      'FastMCP',
      'Model Context Protocol (MCP)',
      'scikit-learn',
      'pandas',
      'NumPy',
      'XGBoost (optional)',
      'LightGBM (optional)',
      'Optuna (optional)',
      'pyarrow (optional, Parquet)',
      'openpyxl (optional, Excel)',
      'pytest',
      'ruff',
      'uv',
    ],
    cardTags: ['MCP', 'FastMCP', 'AutoML', 'PyPI'],
    proof: { value: '27 MCP tools', label: 'PyPI v0.3.4 · MCP Registry · 31 tests passing (README-reported)' },
    highlights: [
      'MCP and FastMCP architecture over stdio; works with Codex, Cursor, Claude Desktop, Cline, VS Code, Kilo Code',
      'Dataset inspection and data-quality analysis (types, missing, duplicates, constants, outliers, correlations)',
      'Data preparation and feature engineering with train-only preprocessing to prevent leakage',
      'CSV, Excel (.xlsx/.xls), and Parquet support via optional dependencies',
      'Asynchronous model-training jobs with lifecycle management (start/status/cancel/list)',
      'AutoML and hyperparameter tuning with Optuna; model comparison with cross-validation',
      'Leakage-aware cross-validation (StratifiedKFold, GroupKFold, TimeSeriesSplit) and protected holdout evaluation',
      'Reproducible machine-learning workflows with split manifests and dataset fingerprints',
      'Model prediction and export with metadata, schema, and library versions; ONNX export where supported',
      'Python package distribution through PyPI with console entry point',
      'Automated testing (31 tests, incl. stdio e2e), linting, and formatting in CI',
      'MCP client compatibility verified across multiple clients',
    ],
    caseStudy: {
      problem:
        'AI assistants can write code but cannot directly load datasets, run cross-validation, tune hyperparameters, or export trained models. Data scientists need a standardised, local-first interface that lets any MCP-compatible assistant perform real data science and ML without sending data to the cloud.',
      users:
        'Data scientists, ML engineers, researchers, and developers who use AI coding assistants (Codex, Cursor, Claude Desktop, Cline, VS Code, Kilo Code) and want to run data analysis, preprocessing, training, and model export locally.',
      built: [
        'MCP server using FastMCP with 27 tools across dataset, analysis, preprocessing, training, AutoML, experiments, models, data splits, and system categories',
        'Lazy tool loading for fast startup; all heavy ML imports deferred until first call',
        'Dataset loader with automatic CSV delimiter detection (comma, semicolon, tab, pipe) and optional Parquet/Excel support',
        'Data quality analysis: missing values, duplicates, constant columns, outliers, correlation analysis, leakage detection, feature drift',
        'Preprocessing pipeline fitted on training data only: imputation, encoding, scaling, feature selection with configurable exclusions',
        'Training algorithms: Logistic/Linear Regression, Decision Trees, Random Forest, Extra Trees, HistGradientBoosting, SVM, KNN; optional XGBoost/LightGBM via extras',
        'Non-blocking training jobs with cooperative cancellation, status polling, and job listing',
        'AutoML engine: candidate training with cross-validation, ranking by objective, optional Optuna tuning, leaderboard output',
        'Leakage-safe cross-validation: preprocessing refitted inside each fold; support for chronological and grouped splits',
        'Protected holdout isolation: test set never used during training or model selection',
        'Experiment tracking in SQLite: dataset fingerprint, feature schema, algorithm, hyperparameters, library versions, metrics, artifacts',
        'Model export with pipeline, metadata, schema, and library versions; prediction with unseen-category warnings',
        'Reproducible split manifests with dataset fingerprints: random, stratified, group, and time-ordered splits',
        'PyPI distribution (devray-datalab-mcp) with uvx installation; MCP Registry registration (io.github.rayklanderman/devray-datalab-mcp)',
        'Comprehensive test suite (31 tests) covering stdio protocol, all 27 tools, delimiter handling, CV strategies, and cancellation',
        'Ruff linting/formatting; GitHub Actions CI with PyPI publishing on tag',
      ],
      architecture: [
        { step: 'Transport', detail: 'stdio MCP transport; server runs as a local subprocess of the AI client' },
        { step: 'Tool loading', detail: 'Lazy imports: tool modules load on first call; no heavy ML imports at startup' },
        { step: 'Data layer', detail: 'CSV/Parquet/Excel loader with delimiter detection; workspace/artifacts directories configurable via env vars' },
        { step: 'Preprocessing', detail: 'Train-only fitting with ColumnTransformer; exclude_columns honoured across prepare/train/compare/export/jobs/automl' },
        { step: 'Training', detail: 'scikit-learn estimators with early stopping; optional XGBoost/LightGBM; cross-validation with leakage-safe strategies' },
        { step: 'AutoML', detail: 'Candidate enumeration → CV scoring → optional Optuna tuning → leaderboard; trial/time budgets enforced' },
        { step: 'Jobs', detail: 'ThreadPoolExecutor with cooperative cancellation; job status persisted; results available after completion' },
        { step: 'Experiments', detail: 'SQLite-backed recording: dataset fingerprint, feature schema, algorithm, hyperparams, lib versions, metrics, artifacts' },
        { step: 'Splits', detail: 'Manifests with dataset fingerprints; validation against current data; test holdout protected' },
        { step: 'Export/Predict', detail: 'Pipeline + metadata + schema saved; prediction validates features and warns on unseen categories' },
        { step: 'Distribution', detail: 'PyPI package with console entry point; uvx install; MCP Registry server.json metadata' },
      ],
      challenges: [
        {
          title: 'Fast MCP startup with heavy ML dependencies',
          detail:
            'Solved by lazy tool loading: tool modules import scikit-learn, pandas, XGBoost, Optuna, etc. only on first call, keeping stdio handshake fast.',
        },
        {
          title: 'Preventing data leakage across the full pipeline',
          detail:
            'Preprocessing fitted on train data only; exclude_columns propagated to prepare/train/compare/export/jobs/automl; CV strategies (TimeSeriesSplit, GroupKFold) isolate test holdout; split manifests store dataset fingerprints for validation.',
        },
        {
          title: 'Reliable non-blocking training with cancellation',
          detail:
            'ThreadPoolExecutor with cooperative cancellation flags; job status persisted to disk; trial and time budgets enforced in AutoML; regression tests verify cancellation behaviour.',
        },
        {
          title: 'Cross-client MCP compatibility',
          detail:
            'Tested with Codex CLI/VS Code, Cursor, Claude Desktop, Cline, VS Code Copilot, Kilo Code. Configuration documented per client with environment variable handling for workspace/artifacts directories.',
        },
      ],
      quality: [
        '31 automated tests (pytest) including stdio protocol e2e, all 27 tools, delimiter handling, CV strategies, and cancellation regression',
        'Ruff linting and formatting enforced in CI',
        'GitHub Actions CI with PyPI publishing on version tags',
        'MIT license; all processing local; no data leaves the machine; path traversal blocked; file sizes/extensions validated',
      ],
      results: [
        { label: 'MCP tools', value: '27', source: 'Server spec (v0.3.4)' },
        { label: 'PyPI version', value: '0.3.4', source: 'pypi.org/project/devray-datalab-mcp/' },
        { label: 'MCP Registry', value: 'io.github.rayklanderman/devray-datalab-mcp', source: 'registry.modelcontextprotocol.io' },
        { label: 'Automated tests', value: '31 passing', source: 'README-reported (GitHub Actions CI)' },
        { label: 'Supported algorithms', value: '9 base + 2 optional (XGBoost, LightGBM)', source: 'README' },
        { label: 'Optional extras', value: 'boosting, explain, parquet, excel', source: 'pyproject.toml' },
      ],
      limitations: [
        'Local-first only: no cloud hosting, no managed infrastructure, no built-in model serving',
        'Optional dependencies (XGBoost, LightGBM, Optuna, SHAP, pyarrow, openpyxl) must be installed separately via extras',
        'ONNX export depends on skl2onnx and model compatibility; not all scikit-learn estimators are supported',
        'AutoML tuning requires Optuna installed in the server environment',
        'Single maintainer; feature requests and bug fixes depend on available capacity',
      ],
    },
  },
  {
    slug: 'ai-health-chat',
    name: 'AI Health Chat',
    tagline: 'Multilingual health-information and triage-support assistant on web and WhatsApp',
    summary:
      'A public-beta assistant that gives educational health guidance in five languages, on an installable web app and on WhatsApp. It keeps track of an ongoing case across turns, escalates consistently when symptoms need professional care, and can produce a SOAP-style summary the user chooses to share with a clinician.',
    categories: ['ai', 'web', 'civic'],
    featured: true,
    order: 2,
    status: 'Public beta',
    projectType: 'Independent product',
    role: 'Founder · full-stack & AI engineer',
    years: '2024 – present',
    award: '1st place, Power Learn Project Class of 2024 graduate hackathon (December 2024)',
    liveUrl: 'https://aihealthchat.qzz.io/',
    videoUrl: 'https://youtu.be/Ic3GXYO-cS0',
    repo: { visibility: 'private' },
    techStack: [
      'React',
      'TypeScript',
      'Vite',
      'Supabase (PostgreSQL, RLS)',
      'Vercel',
      'Groq',
      'OpenRouter',
      'Mistral / Pixtral',
      'Meta WhatsApp integration',
    ],
    cardTags: ['React', 'TypeScript', 'Supabase', 'Multimodal AI'],
    proof: { value: '5 languages', label: 'Web PWA and WhatsApp · 144 tests passing (README-reported)' },
    highlights: [
      'Five languages (English, Kiswahili, French, Spanish, Dutch) across a web PWA and WhatsApp',
      'Multi-turn case state, Medium/High detail modes and consistent safety escalation',
      'Supabase Row Level Security, server-side provider keys, consent and retention purging',
    ],
    caseStudy: {
      problem:
        'Many people look up health concerns on a phone first, often in a language other than English, and need to know when a symptom calls for professional care. General-purpose chatbots rarely keep a consistent picture of the case or apply the same safety rules in every language.',
      users:
        'People looking for general health information in English, Kiswahili, French, Spanish or Dutch, and the clinicians they later see, who can receive a structured summary the user chooses to share.',
      built: [
        'Web PWA and Meta WhatsApp integration served by the same assistant logic.',
        'Medium and High detail response modes with consistent safety escalation and a healthcare disclaimer.',
        'Conversation continuity and triage routing, with a multi-turn case state so follow-up questions refer back to the right case.',
        'Image analysis with Mistral/Pixtral, deliberately conservative and limited to first-aid level guidance.',
        'Biometric tracking: manual entry plus opted-in extraction from chat, with validation and trend charts.',
        'SOAP-style consultation reports built only from measured or logged vitals, with provenance for each value, and privacy-minded share links.',
        'Provider fallback across Groq, OpenRouter and Mistral so one provider outage does not take the assistant down.',
      ],
      architecture: [
        { step: 'Channels', detail: 'Installable web app (PWA) and a Meta WhatsApp webhook with request verification.' },
        { step: 'Orchestration', detail: 'Server-side routing, case state and detail modes; provider keys never reach the browser.' },
        { step: 'Models', detail: 'Groq and OpenRouter text models with fallback; Mistral/Pixtral for images.' },
        { step: 'Data', detail: 'Supabase PostgreSQL with Row Level Security, opt-in consent and retention purging.' },
        { step: 'Outputs', detail: 'Guidance with disclaimers and escalation; SOAP reports with vitals provenance; share links.' },
      ],
      challenges: [
        {
          title: 'Keeping a long conversation coherent',
          detail:
            'A structured case state carries symptoms and context between turns, so a follow-up like "it is worse today" is interpreted against the right case instead of starting over.',
        },
        {
          title: 'Applying the same safety rules in five languages',
          detail:
            'Escalation guardrails and disclaimers apply regardless of language or detail mode, and the test suite includes checks across all five languages.',
        },
        {
          title: 'Reports a clinician can trust',
          detail:
            'SOAP summaries only use vitals that were measured or logged and record where each value came from, rather than letting the model infer numbers.',
        },
      ],
      quality: [
        'Automated test suite, which the project README reports as 144 passing tests, including five-language checks.',
        'Supabase Row Level Security, server-side API keys, webhook verification and rate limits.',
        'Opt-in consent, retention purging and a visible healthcare disclaimer.',
      ],
      results: [
        { label: 'Hackathon', value: '1st place, PLP Class of 2024 graduate hackathon', source: 'Owner-reported, Dec 2024' },
        { label: 'Automated tests', value: '144 passing', source: 'README-reported' },
        { label: 'Languages', value: '5', source: 'Product feature' },
      ],
      limitations: [
        'Provides educational guidance and triage support. It is not a diagnostic tool, has not been clinically validated, and does not prescribe or replace a clinician.',
        'Image analysis is intentionally conservative and limited.',
        'Public beta: features and behaviour are still changing.',
      ],
    },
  },
  {
    slug: 'eyesense',
    name: 'EyeSense',
    tagline: 'AI visual assistance for blind and low-vision Android users',
    summary:
      'An Android-first Flutter app that describes scenes, reads printed text aloud fully offline, and answers spoken questions about a captured image. It was built around TalkBack, explicit consent before any image leaves the phone, and clear limits on what the AI may say.',
    categories: ['mobile', 'ai', 'civic'],
    featured: true,
    order: 3,
    status: 'Mobile prototype',
    projectType: 'Innovation showcase project',
    role: 'Full-stack & AI engineer',
    event: 'MUA Innovation Week 2026',
    years: '2026',
    repo: { visibility: 'public', url: 'https://github.com/RealDevRay/eyesense' },
    techStack: [
      'Flutter',
      'Dart',
      'Google ML Kit (on-device OCR)',
      'Cloudflare Workers',
      'TypeScript',
      'Groq (vision)',
      'Vitest',
    ],
    cardTags: ['Flutter', 'On-device OCR', 'Cloudflare Workers', 'Vision AI'],
    proof: { value: 'Offline OCR', label: 'TalkBack-first Android design · consent before any image leaves the phone' },
    highlights: [
      'Offline OCR with Google ML Kit; scene description and image Q&A through a Groq vision model',
      'TalkBack semantics, interruptible text-to-speech, speech commands, high contrast and 200% text scale',
      'Cloudflare Worker with auth, rate limits, concurrency and budget caps; consent before cloud processing',
    ],
    caseStudy: {
      problem:
        'Blind and low-vision people need fast, spoken descriptions of printed text and their surroundings, through controls that work with a screen reader. They also need honesty about what an AI system cannot safely tell them.',
      users: 'Blind and low-vision Android users. The interface is available in English and Kiswahili.',
      built: [
        'Describe Scene, Read Text and Ask a Question flows, with Stop and Repeat controls throughout.',
        'Read Text runs fully offline with Google ML Kit, so printed text works without a connection.',
        'TalkBack semantics, interruptible text-to-speech, speech commands, a maximum-contrast theme, Atkinson Hyperlegible type and support for 200% text scale.',
        'A Cloudflare Worker that holds the shared provider key and enforces authorisation, rate limits, concurrency caps and a budget cap.',
        'Optional bring-your-own Groq key, kept in secure storage on the device.',
        'Explicit consent before an image is sent for cloud processing, and an output safety supervisor that filters what is spoken.',
      ],
      architecture: [
        { step: 'Capture', detail: 'Camera snapshot on the device; nothing is uploaded without consent.' },
        { step: 'On device', detail: 'Google ML Kit OCR for Read Text, fully offline.' },
        { step: 'Cloud (opt-in)', detail: 'Cloudflare Worker → Groq vision model for scene description and follow-up questions.' },
        { step: 'Safety', detail: 'Output policy supervisor removes unsafe guidance, such as navigation or road-crossing instructions.' },
        { step: 'Speech', detail: 'Interruptible text-to-speech designed to work alongside TalkBack.' },
      ],
      challenges: [
        {
          title: 'Not over-promising',
          detail:
            'The app refuses navigation and road-crossing guidance. A vision model cannot judge traffic or distance reliably enough for that.',
        },
        {
          title: 'Protecting a shared API key in a mobile app',
          detail:
            'The provider key lives in the Worker, not the APK. The Worker adds authorisation, rate limits, concurrency caps and a spending cap, and users can bring their own key instead.',
        },
        {
          title: 'Working without a connection',
          detail: 'Text reading uses on-device ML Kit, so the most common task keeps working offline.',
        },
      ],
      quality: [
        'The README reports 24 Flutter tests and 10 Worker tests passing.',
        'Consent prompt before cloud processing; secure storage for user-supplied keys.',
      ],
      results: [{ label: 'Automated tests', value: '24 Flutter · 10 Worker', source: 'README-reported' }],
      limitations: [
        'Prototype: on-device TalkBack testing and a formal contrast audit are still pending.',
        'The ReadingAgent summarisation step is a stub and has been deferred.',
        'No public APK has been released; this page describes the engineering, not a store listing.',
        'Not a navigation aid.',
      ],
    },
  },
  {
    slug: 'movie-recommendation',
    name: 'Movie Recommendation Project',
    tagline: 'Predicting unseen movie ratings from about 10 million user ratings',
    summary:
      'A hybrid recommender built for an ExploreAI Academy community competition on Kaggle, as the optional final project of the ALX Data Science programme. It combines 50-factor SVD with LightGBM on the full dataset and improved the public-leaderboard RMSE from 1.21 to 0.82 over eight submissions. I did all of the work myself, from data preparation and feature engineering to training and evaluating the model.',
    categories: ['ml'],
    featured: true,
    order: 4,
    status: 'Competition entry',
    projectType: 'Programme final project (optional)',
    role: 'Sole ML engineer: data, features, model training & evaluation',
    event: 'ALX Data Science · ExploreAI Academy community competition on Kaggle',
    years: '2026',
    repo: { visibility: 'public', url: 'https://github.com/rayklanderman/mrp-2026' },
    techStack: ['Python', 'LightGBM', 'SVD (matrix factorisation)', 'scikit-learn', 'Pandas', 'NumPy', 'SciPy'],
    cardTags: ['Python', 'LightGBM', 'SVD', 'scikit-learn'],
    proof: { value: 'RMSE 0.82', label: 'Down from 1.21 · Kaggle public leaderboard, 8 submissions, ~10M ratings' },
    highlights: [
      'Hybrid model: 50-factor SVD collaborative filtering feeding a LightGBM regressor',
      'Trained on about 10 million ratings with no sampling; 156 reported features',
      'Public-leaderboard RMSE 1.21 → 0.82 across eight submissions',
    ],
    caseStudy: {
      problem:
        'Predict the rating a user would give a film they have not rated yet, using their rating history and information about the films.',
      users:
        'A course competition scored by RMSE. The same approach applies to recommendation features in streaming and e-commerce catalogues.',
      built: [
        'A 50-factor SVD model that captures user and movie latent factors from the rating matrix.',
        'A LightGBM model that takes SVD outputs together with engineered features, making it a hybrid of collaborative and content signals.',
        'A feature set reported at 156 features, covering collaborative signals, content-based encodings and temporal patterns.',
        'Training on the full dataset of about 10 million ratings, without sampling.',
        'Eight leaderboard submissions, each tested against the previous best.',
      ],
      architecture: [
        { step: 'Data', detail: 'About 10 million user–movie ratings plus movie metadata.' },
        { step: 'Collaborative filtering', detail: '50-factor SVD on the rating matrix.' },
        { step: 'Features', detail: 'SVD outputs combined with engineered collaborative, content and temporal features.' },
        { step: 'Model', detail: 'LightGBM gradient-boosted regressor predicting the rating.' },
        { step: 'Evaluation', detail: 'RMSE, checked through public-leaderboard submissions.' },
      ],
      challenges: [
        {
          title: 'Working at full scale',
          detail: 'The models trained on all of the roughly 10 million ratings rather than a sample.',
        },
        {
          title: 'Combining two modelling families',
          detail:
            'SVD factors become inputs to a gradient-boosted model, so the model can learn from both collaborative and content signals.',
        },
      ],
      results: [
        { label: 'RMSE (baseline)', value: '1.21', source: 'Kaggle public leaderboard' },
        { label: 'RMSE (best)', value: '0.82', source: 'Kaggle public leaderboard, 8 submissions' },
      ],
      limitations: [
        'The 0.82 figure is a public-leaderboard score. It is not a final private-leaderboard result or a production metric.',
        'How much each feature group contributed to the final score has not been broken down here.',
      ],
    },
  },
  {
    slug: 'profit-targeted-churn-retention',
    name: 'Profit-Targeted Churn Retention',
    tagline: 'Churn prediction with expected-profit targeting for a US wireless carrier (ROC-AUC 0.698, $49.5k/month net profit per 100k customers)',
    summary:
      'An end-to-end applied machine learning project for a US wireless carrier: exploratory analysis, a tuned gradient-boosting churn model (LightGBM, XGBoost), and a cost-benefit layer that decides who to contact. Built for the GCI World 2026 Winter final assignment (Matsuo-Iwasawa Lab, The University of Tokyo). Ranks customers by expected profit instead of churn risk alone, turning a campaign that loses money into one with modelled net profit of ~$49,526/month per 100k customers (ROI 74%).',
    categories: ['ml'],
    featured: true,
    order: 5,
    status: 'Course final assignment (GCI World 2026)',
    projectType: 'Academic capstone · applied ML with decision analytics',
    role: 'Sole ML engineer: EDA, feature engineering, modelling, calibration, profit modelling, sensitivity analysis',
    years: '2026',
    event: 'University of Tokyo Matsuo Lab · GCI World 2026',
    repo: { visibility: 'public', url: 'https://github.com/rayklanderman/profit-targeted-churn-retention' },
    techStack: ['Python', 'pandas', 'scikit-learn', 'LightGBM', 'XGBoost', 'matplotlib', 'python-pptx', 'Jupyter'],
    cardTags: ['Python', 'LightGBM', 'XGBoost', 'Decision Analytics'],
    proof: { value: 'ROC-AUC 0.698', label: 'vs baseline 0.678 · 95% bootstrap CI [0.691, 0.705] · ~100k records · 113 features' },
    highlights: [
      '~100,000 telecom customer records; 98 raw columns engineered into 113 features (usage trends, failure rates, handset age vs tenure, overage share, missing demographics)',
      'LightGBM and XGBoost (tied); 80/20 stratified hold-out + 5-fold CV with early-stopped tuning',
      'ROC-AUC 0.698 (95% bootstrap CI 0.691–0.705) vs baseline 0.678; top 10% risk scores contain 1.6× more churners',
      'Lifecycle finding: churn cliffs at first anniversary (63% churn, 12k customers) and handset age 300–420 days',
      'Probability calibration (Platt scaling) + Bayes re-weighting for 2% real churn rate vs 50% training sample',
      'Cost-benefit framework (Verbraken et al. 2013): expected-gain rule per customer; profit-based targeting',
      'Modelled base case: 16,639 contacts, net profit ~$49,526/month per 100k customers, ROI 74%',
      'Sensitivity analysis across offer leakage, acceptance rate, true churn rate, customer value horizon',
      'Pessimistic scenario ~break-even; alternatives: risk-only ($27,256), lifecycle rule (-$18,506), contact all (-$153,622)',
      'Proposed 8-week randomised pilot (50% offer / 50% hold-out) to measure true save rate and offer leakage',
      'Executed notebook + script + 15-slide deck (PDF) with all charts and results; reproducible via `analysis.py`',
    ],
    caseStudy: {
      problem:
        'A wireless carrier needs to know which customers are about to leave, when they are most at risk, and how to spend a limited retention budget so the campaign actually makes money. Ranking by churn probability alone contacts many customers who would stay anyway or whose save value does not cover the offer cost.',
      users:
        'Retention marketing and analytics teams at telecom operators; applicable to any subscription business with churn and customer-value data.',
      built: [
        'EDA: two lifecycle cliffs (tenure ~12 months, handset age 300–420 days), tenure-by-handset-age heatmap, weaker signals (usage change, handset price, call quality).',
        'Feature engineering: 98 raw columns → 113 features including usage trends, failure rates, handset age relative to tenure, overage share, count of missing demographics.',
        'Models: logistic regression, random forest, XGBoost, LightGBM, and a blend. 80/20 stratified hold-out plus 5-fold cross-validation with early-stopped tuning.',
        'Calibration: Platt scaling on hold-out probabilities; re-weighted with Bayes\' rule using 2% population churn rate vs 50% training sample.',
        'Profit layer: expected gain per customer = P(churn|x) × save_rate × customer_value − offer_cost × (1 − P(churn|x)) × leakage_rate. Contact only if expected gain > 0.',
        'Sensitivity scenarios: pessimistic, base, upside across offer leakage, acceptance, true churn rate, value horizon.',
        'Reproducible pipeline: `analysis.py` (script), `make_nb.py` (notebook builder), `build_deck.py` (slide generator).',
      ],
      architecture: [
        { step: 'EDA', detail: 'Lifecycle cliffs, heatmaps, signal screening on ~100k records.' },
        { step: 'Features', detail: '113 engineered features from 98 raw columns; usage, failure, handset, demographics, missingness.' },
        { step: 'Modelling', detail: 'Logistic, RF, XGBoost, LightGBM, blend; 80/20 hold-out + 5-fold CV; early-stopped tuning.' },
        { step: 'Calibration', detail: 'Platt scaling on hold-out; Bayes re-weighting to population prevalence (2%).' },
        { step: 'Profit targeting', detail: 'Verbraken et al. (2013) expected-gain rule per customer; threshold at expected gain > 0.' },
        { step: 'Sensitivity', detail: 'Scenarios across leakage, acceptance, churn rate, horizon; pessimistic/base/upside.' },
      ],
      challenges: [
        {
          title: 'Moderate AUC (~0.70) typical for behavioural telecom data',
          detail:
            'The proposal does not rely on a perfect model because it contacts only customers where the expected-gain calculation clearly pays. Profit-based targeting is robust to moderate discrimination.',
        },
        {
          title: 'Honest handling of over-sampled training data',
          detail:
            'Training sample ~50% churners vs ~2% real monthly churn. Probabilities calibrated (Platt) and re-weighted with Bayes\' rule before any money figure is computed.',
        },
        {
          title: 'Profit depends on offer design assumptions',
          detail:
            'Offer leakage (loyal customers claiming the offer) and real save rate are assumptions. Sensitivity analysis shows which assumptions matter most; pilot proposed to measure them.',
        },
      ],
      quality: [
        'Executed Jupyter notebook with all outputs and charts preserved.',
        'Reproducible script (`analysis.py`) and notebook builder (`make_nb.py`).',
        'Bootstrap 95% CI on hold-out AUC (0.691–0.705) and profit intervals.',
        'Slide deck (15 slides, PDF) auto-generated from `outputs/` via `build_deck.py`.',
      ],
      results: [
        { label: 'Model', value: 'LightGBM (tuned), tied with tuned XGBoost', source: 'Hold-out evaluation' },
        { label: 'ROC-AUC', value: '0.698', source: '20k-customer hold-out, 95% bootstrap CI [0.691, 0.705]' },
        { label: 'Baseline', value: '0.678', source: 'Default XGBoost on raw columns' },
        { label: 'Lift (top 10%)', value: '1.6×', source: 'Risk score decile analysis' },
        { label: 'Churn cliff (month 12)', value: '63% (12,032 customers)', source: 'Tenure-by-handset-age analysis' },
        { label: 'Net profit (base case)', value: '~$49,526/month per 100k', source: 'Modelled projection under stated assumptions' },
        { label: 'ROI (base case)', value: '74%', source: 'Modelled projection under stated assumptions' },
      ],
      limitations: [
        'The 0.698 AUC is moderate, typical for behavioural telecom data. The profit-based approach contacts only customers where expected gain is clearly positive.',
        'Profit figures are modelled projections under stated assumptions (offer leakage, acceptance rate, save rate, customer value horizon), not realised commercial returns.',
        'The 10–12 month and 300-day patterns may reflect contract effects or sampling; correlation is not causation.',
        'The 90% profit interval reflects hold-out sampling noise only, not uncertainty in the business assumptions.',
        'Next step: 8-week randomised pilot (50% offer, 50% hold-out) to measure true save rate and offer leakage, then uplift modelling.',
        'Source data (`Client.csv`, `Record.csv`) belongs to the course and is not included in the repository.',
      ],
    },
  },
  {
    slug: 'gpt2-rewriting',
    name: 'Rewriting GPT-2: Targeted Parameter Modification',
    tagline: 'Experimental investigation of factual knowledge representation in GPT-2 124M via targeted editing of 1,536 parameters',
    summary:
      'A research-oriented project from the Stanford Probability for AI programme exploring how language models represent factual knowledge and how targeted changes to internal parameters can influence predictions. Modified the model\'s association of the Louvre from Paris to Rome by editing 1,536 of 124.4M parameters over 120 training steps, achieving 99% probability on the new target prediction with 4/4 held-out tests passing.',
    categories: ['ml', 'ai'],
    featured: true,
    order: 6,
    status: 'Research experiment (Stanford Probability for AI)',
    projectType: 'Academic research experiment',
    role: 'Sole researcher: experimental design, implementation, evaluation',
    years: '2026',
    event: 'Stanford Probability for AI (Fall 2026)',
    repo: { visibility: 'unknown' },
    techStack: ['Python', 'PyTorch', 'Transformers (Hugging Face)', 'GPT-2 124M', 'Jupyter'],
    cardTags: ['PyTorch', 'GPT-2', 'Model Editing', 'Interpretability'],
    proof: { value: '1,536 params / 124.4M', label: '99% target probability · 4/4 held-out tests · 120 steps (Stanford PAI coursework)' },
    highlights: [
      'GPT-2 124M (124.4 million parameters) from Hugging Face Transformers',
      'Targeted editing of 1,536 parameters (0.0012% of model) to change factual association: Louvre location from Paris → Rome',
      'Controlled factual association experiments with held-out evaluation',
      'Small training-data experiments (120 steps) to measure parameter efficiency',
      'Activation analysis to understand how knowledge is represented and modified',
      'Ablation experiments testing necessity and sufficiency of edited parameters',
      'Achieved 99% probability on new target prediction; 4/4 held-out tests passed',
      'Experimental methodology documented with reproducibility considerations',
    ],
    caseStudy: {
      problem:
        'Large language models store vast amounts of factual knowledge in their parameters, but it is unclear how localized or distributed these representations are. Can a specific factual association be modified by editing a tiny fraction of parameters without destroying general capabilities?',
      users:
        'Researchers in LLM interpretability, model editing, and mechanistic understanding; engineers building systems that need to update model knowledge efficiently.',
      built: [
        'Loaded GPT-2 124M and identified parameters associated with the target fact (Louvre location).',
        'Designed targeted editing procedure modifying 1,536 parameters over 120 gradient steps.',
        'Evaluated on target fact (Louvre → Rome) and held-out facts to measure specificity and collateral effects.',
        'Measured activation changes to understand representation shifts.',
        'Conducted ablation experiments to test necessity/sufficiency of edited parameters.',
      ],
      architecture: [
        { step: 'Model', detail: 'GPT-2 124M (12 layers, 768 hidden, 12 heads) from Hugging Face Transformers.' },
        { step: 'Fact localisation', detail: 'Identified parameter subset associated with target fact using causal tracing / activation analysis.' },
        { step: 'Editing', detail: 'Gradient-based optimisation on 1,536 parameters for 120 steps with target token "Rome".' },
        { step: 'Evaluation', detail: 'Target probability, held-out fact preservation, activation drift, ablation of edited subset.' },
      ],
      challenges: [
        {
          title: 'Localising factual knowledge in a distributed representation',
          detail:
            'Facts are not stored in single neurons. Causal tracing and activation patching were used to identify a candidate parameter subset for the target fact.',
        },
        {
          title: 'Avoiding catastrophic forgetting of other knowledge',
          detail:
            'Editing must change the target fact while preserving other capabilities. Held-out tests and activation analysis measured collateral damage.',
        },
        {
          title: 'Distinguishing memorisation from generalisation',
          detail:
            'The experiment tests parameter efficiency for a specific fact, not a general-purpose model editing method. Results do not imply a scalable editing technique.',
        },
      ],
      quality: [
        'Controlled experimental setup with held-out evaluation (4/4 tests passed).',
        'Activation analysis provides mechanistic insight beyond behavioural metrics.',
        'Ablation experiments test necessity and sufficiency of the edited parameter subset.',
      ],
      results: [
        { label: 'Parameters modified', value: '1,536 / 124.4M (0.0012%)', source: 'Experiment log' },
        { label: 'Training steps', value: '120', source: 'Experiment log' },
        { label: 'Target probability', value: '99% (Rome)', source: 'Held-out evaluation' },
        { label: 'Held-out tests', value: '4/4 passed', source: 'Experiment log' },
      ],
      limitations: [
        'Single-fact experiment on one model (GPT-2 124M); results do not generalise to other facts, models, or scales.',
        'Not a general-purpose model-editing method; the technique is specific to the experimental setup and fact type.',
        'The 99% target probability measures the model\'s predicted likelihood of the target token "Rome" on the specific controlled prompts tested; it is not model accuracy or evidence of general-purpose factual editing.',
        'No evaluation of downstream task performance, reasoning, or generation quality beyond the target fact.',
        'The edited model is not released; this is a research experiment, not a production tool.',
        'Stanford Probability for AI is a course/programme, not a Stanford degree. This work was coursework, not independent research publication.',
        'Official Stanford project portfolio: https://pai.stanford.edu/pai1/portfolio/vkT4Pq7wygeZK6dn3nSriEKgOXG3',
      ],
    },
  },
  {
    slug: 'bank-marketing-calibration',
    name: 'Bank Marketing Probability Calibration',
    tagline: 'Probability calibration on the UCI Bank Marketing dataset (41,188 records) — original calibration gap 23.27 pp, recalibrated gap 18.26 pp',
    summary:
      'Stanford Probability for AI final project involving the UCI Bank Marketing dataset. Applied logistic regression, Naive Bayes, and Bayesian approaches with probability calibration, statistical inference, bootstrap confidence intervals, locked test-set evaluation, and recalibration experiments. Reduced the original calibration gap from 23.27 percentage points to 18.26 percentage points under the chosen metric and evaluation context.',
    categories: ['ml'],
    featured: true,
    order: 7,
    status: 'Course final project (Stanford Probability for AI)',
    projectType: 'Academic course project (team-based)',
    role: 'Team member: modelling, calibration, evaluation, statistical inference',
    years: '2026',
    event: 'Stanford Probability for AI (Oct–Nov 2026)',
    repo: { visibility: 'unknown' },
    techStack: ['Python', 'scikit-learn', 'pandas', 'NumPy', 'SciPy', 'statsmodels', 'Jupyter'],
    cardTags: ['Python', 'Calibration', 'Logistic Regression', 'Bootstrap CI'],
    proof: { value: 'Calibration gap 23.27 → 18.26 pp', label: 'UCI Bank Marketing (41,188 records) · locked test set · bootstrap CI (Stanford PAI coursework)' },
    highlights: [
      'UCI Bank Marketing dataset: 41,188 records, 20 input features, binary classification (term deposit subscription)',
      'Logistic regression as primary model; Naive Bayes and Bayesian approaches for comparison',
      'Probability calibration: Platt scaling and isotonic regression',
      'Statistical inference with bootstrap confidence intervals on calibration metrics',
      'Locked test-set evaluation: test set held out until final evaluation to prevent leakage',
      'Recalibration experiments comparing pre/post calibration performance',
      'Original calibration gap: 23.27 percentage points (metric and context defined in project)',
      'Recalibrated gap: 18.26 percentage points under same metric and evaluation context',
      'Individual contribution distinguished from collaborative team results',
    ],
    caseStudy: {
      problem:
        'Predictive models for marketing campaigns often produce miscalibrated probabilities: a predicted 80% probability may correspond to a very different true frequency. This undermines cost-sensitive decisions like who to contact. The project evaluates and improves calibration on a real marketing dataset.',
      users:
        'Marketing analytics teams, data scientists building scoring models, researchers in probability calibration and statistical inference.',
      built: [
        'Data preparation and exploratory analysis of the UCI Bank Marketing dataset (41,188 records, 20 features).',
        'Logistic regression baseline with feature engineering and regularisation.',
        'Naive Bayes and Bayesian logistic regression for comparison.',
        'Probability calibration using Platt scaling and isotonic regression on a held-out validation set.',
        'Calibration evaluation: reliability diagrams, expected calibration error (ECE), maximum calibration error (MCE), and the project\'s primary calibration gap metric.',
        'Bootstrap confidence intervals (percentile/BCa) for calibration metrics to quantify uncertainty.',
        'Locked test-set protocol: test set accessed only once for final evaluation.',
        'Recalibration experiments comparing multiple calibration methods and their effect on the primary gap metric.',
        'Team collaboration with individual contributions documented.',
      ],
      architecture: [
        { step: 'Data', detail: 'UCI Bank Marketing dataset; train/validation/test splits with locked test set.' },
        { step: 'Models', detail: 'Logistic regression (primary), Naive Bayes, Bayesian logistic regression.' },
        { step: 'Calibration', detail: 'Platt scaling (sigmoid) and isotonic regression fitted on validation set.' },
        { step: 'Evaluation', detail: 'Reliability diagrams, ECE, MCE, primary calibration gap metric; bootstrap CIs.' },
        { step: 'Recalibration', detail: 'Iterative comparison of calibration methods; final model selected on validation, evaluated on locked test.' },
      ],
      challenges: [
        {
          title: 'Locked test-set discipline',
          detail:
            'The test set was only accessed for final evaluation. All model selection, calibration method choice, and hyperparameter tuning used the validation set only.',
        },
        {
          title: 'Distinguishing individual contribution in a team project',
          detail:
            'The project was collaborative. My individual work focused on modelling, calibration implementation, bootstrap CI computation, and evaluation methodology.',
        },
        {
          title: 'Metric definition and context',
          detail:
            'The "calibration gap" metric (23.27 pp → 18.26 pp) is project-specific. The exact definition (e.g., ECE variant, binning strategy, population-weighted vs uniform) and evaluation context are documented in the project artifacts.',
        },
      ],
      quality: [
        'Locked test-set evaluation prevents optimistic bias.',
        'Bootstrap confidence intervals provide uncertainty quantification for calibration metrics.',
        'Multiple calibration methods compared under identical evaluation protocol.',
        'Team contributions documented; individual work distinguished.',
      ],
      results: [
        { label: 'Dataset', value: '41,188 records, 20 features', source: 'UCI Bank Marketing dataset' },
        { label: 'Original calibration gap', value: '23.27 pp', source: 'Project metric on locked test set' },
        { label: 'Recalibrated gap', value: '18.26 pp', source: 'Project metric on locked test set' },
        { label: 'Models evaluated', value: 'Logistic regression, Naive Bayes, Bayesian LR', source: 'Project artifacts' },
        { label: 'Calibration methods', value: 'Platt scaling, isotonic regression', source: 'Project artifacts' },
      ],
      limitations: [
        'Stanford Probability for AI is a course/programme, not a Stanford degree. This was coursework, not an independent research publication.',
        'The calibration gap metric is project-specific (an ECE variant); the exact definition (binning, weighting, etc.) and evaluation context should be consulted in the project artifacts.',
        'Results are from a course final project; the dataset is a standard UCI benchmark, not a proprietary or production dataset.',
        'Individual contribution is distinguished from team results where possible, but some outputs are inherently collaborative.',
        'If research artifacts are inaccessible, this summary is appropriately qualified and identifies missing verification evidence.',
        'Official Stanford project portfolio: https://pai.stanford.edu/pai1/portfolio/vkT4Pq7wygeZK6dn3nSriEKgOXG3',
      ],
    },
  },
  {
    slug: 'sauti-mtaani-nairobi',
    name: 'Sauti Mtaani Nairobi',
    tagline: 'Structured resident feedback for the Office of the Nairobi Woman Representative',
    summary:
      'A bilingual (English and Kiswahili) resident-feedback platform built for the Office of the Nairobi Woman Representative, Hon. Esther Passaris. Residents give consent and answer short ward-level polls. Staff see only aggregate, privacy-protected results, and AI suggestions always need a person to approve them.',
    categories: ['civic', 'web', 'ai'],
    featured: true,
    order: 8,
    status: 'Live web app',
    projectType: 'Civic platform',
    role: 'Full-stack & AI engineer',
    event: 'Built for the Office of the Nairobi Woman Representative',
    liveUrl: 'https://www.sautimtaani.site/',
    videoUrl: 'https://youtu.be/xKE3hNbTLGs',
    repo: { visibility: 'private' },
    techStack: ['Next.js', 'TypeScript', 'Supabase (PostgreSQL, RLS)', 'Groq', 'Vitest'],
    cardTags: ['Next.js', 'TypeScript', 'Supabase', 'Groq'],
    proof: { value: 'Human-reviewed AI', label: 'Staff approve every AI suggestion · PII scrubbed before any AI call' },
    highlights: [
      'Consent-first ward polls in English and Kiswahili, with aggregate-only staff dashboards',
      'Suppression thresholds, digest-based anti-abuse and local PII scrubbing before any AI call',
      'Human oversight: AI theme and moderation suggestions need staff approval',
    ],
    caseStudy: {
      problem:
        'Residents rarely have a structured, privacy-respecting way to tell their representative\'s office what matters in their ward. Staff need aggregate insight without handling individual personal data.',
      users: 'Nairobi residents, in English or Kiswahili, and authorised staff in the representative\'s office.',
      built: [
        'Consent and privacy notices, then a short registration (ward, age band, gender) and a 2–4 question poll.',
        'Privacy-safe live results for residents, and aggregate-only dashboards for staff.',
        'Suppression thresholds so small groups are never shown in a way that could identify someone.',
        'Digest-based anti-abuse, so duplicate submissions can be detected without storing raw identifiers.',
        'A resident FAQ grounded in published facts.',
        'Optional Groq-based assistance with local PII scrubbing before text leaves the server, plus quotas and rate limits.',
        'Theme and moderation suggestions that are advisory only. AI never silently labels a submission or changes public content.',
      ],
      architecture: [
        { step: 'Resident app', detail: 'English/Kiswahili interface; consent, registration and short polls.' },
        { step: 'Server', detail: 'Validation, anti-abuse digests, quotas and rate limits.' },
        { step: 'Data', detail: 'Supabase PostgreSQL with Row Level Security.' },
        { step: 'Reporting', detail: 'Aggregates with suppression thresholds; staff dashboards never show individual responses.' },
        { step: 'AI assist', detail: 'PII scrubbed locally → Groq → suggestion queue → staff approval.' },
      ],
      challenges: [
        {
          title: 'Keeping humans in charge',
          detail:
            'AI produces suggestions, not decisions. Authorised staff approve any suggested tag or moderation action before it takes effect.',
        },
        {
          title: 'Privacy in small wards',
          detail: 'Suppression thresholds hide breakdowns that are too small to publish safely.',
        },
        {
          title: 'Abuse prevention without tracking people',
          detail: 'Digest-based checks limit repeat submissions without keeping raw identifiers.',
        },
      ],
      quality: [
        'CI gates for type checking, linting, Vitest tests and a production build (project README).',
        'Supabase Row Level Security; local PII scrubbing; quotas and rate limits on AI features.',
      ],
      limitations: [
        'Results come from a self-selected group of residents and are not a scientific poll.',
        'Taking part has no effect on eligibility for bursaries, programmes or other services.',
        'AI suggestions are advisory and only take effect after staff review.',
      ],
    },
  },
  {
    slug: 'tutalearn',
    name: 'TutaLearn',
    tagline: "AI-supported learning for Kenya's Competency-Based Curriculum (CBC)",
    summary:
      "A mobile-first learning platform for Kenya's CBC: grade-by-grade syllabus content, quizzes and exams, progress tracking and report cards, with an AI tutor that knows the learner's grade and subject. A content pipeline validates generated material and keeps it in draft until it is reviewed and published. WhatsApp and M-Pesa features are coming soon.",
    categories: ['ai', 'web', 'civic'],
    featured: true,
    order: 9,
    status: 'Live web app · active development',
    projectType: 'Independent product',
    role: 'Full-stack & AI engineer',
    liveUrl: 'https://tutalearn.qzz.io/',
    repo: { visibility: 'private' },
    techStack: ['Next.js', 'React', 'TypeScript', 'Supabase (Auth, PostgreSQL, RLS)', 'OpenRouter'],
    cardTags: ['Next.js', 'TypeScript', 'Supabase', 'AI tutoring'],
    proof: { value: 'Every CBC grade', label: 'Syllabus, quizzes and exams in place · grade-aware AI tutor' },
    highlights: [
      'Grade syllabus content, quizzes and exams in place, with progress tracking, report cards and parent views',
      'Grade- and subject-aware AI tutoring',
      'Content pipeline with validation and draft review before publishing; automated tests and CI/CD',
    ],
    caseStudy: {
      problem:
        "Learners and parents following Kenya's CBC need curriculum-aligned practice and clear progress reporting. Generic AI tutors do not know which grade, subject or strand a learner is working on.",
      users: 'CBC learners and their parents or guardians.',
      built: [
        'Syllabus content for each CBC grade, with quizzes and exams (completed, owner-reported).',
        'Learner progress tracking, report cards and parent-facing views.',
        "AI tutoring that uses the learner's grade and subject as context.",
        'A curriculum operations pipeline: generated content is validated, held as a draft, then reviewed and published.',
        'Supabase Auth with PostgreSQL and Row Level Security for learner data.',
        'Integration architecture for WhatsApp and Safaricom Daraja (M-Pesa), ahead of launching those channels.',
      ],
      architecture: [
        { step: 'Content pipeline', detail: 'Generate → validate → draft → review → publish.' },
        { step: 'Data', detail: 'Supabase Auth and PostgreSQL with Row Level Security.' },
        { step: 'Learning app', detail: 'Next.js web app for lessons, assessments and progress.' },
        { step: 'Tutor', detail: 'LLM tutoring with grade and subject context.' },
        { step: 'Reporting', detail: 'Report cards and parent views built from progress data.' },
      ],
      challenges: [
        {
          title: 'Quality control for generated content',
          detail: 'Generated lessons go through validation and stay in draft until they are reviewed and published.',
        },
        {
          title: 'Context-aware tutoring',
          detail: "The tutor is scoped to the learner's grade and subject, so answers match what the learner is studying.",
        },
      ],
      quality: [
        'Automated tests and a CI/CD pipeline are in place (confirmed by the owner; test counts are not published here).',
        'Row Level Security on learner data.',
      ],
      limitations: [
        'WhatsApp and M-Pesa (Daraja) features are coming soon and are not live yet.',
        'In active development; offline use is limited.',
      ],
    },
  },
  {
    slug: 'luminae',
    name: 'Luminae',
    tagline: 'Five-agent research-paper analysis built on Mistral models',
    summary:
      'A Mistral Worldwide Hackathon entry that reads a research paper with Mistral OCR and runs five specialised agents over it: a methodology critique, a dataset audit, experiment suggestions and a grant outline, then a synthesis. Outputs are structured and cost-controlled, and they are meant as decision support.',
    categories: ['ai', 'web'],
    featured: true,
    order: 10,
    status: 'Live web app',
    projectType: 'Hackathon entry',
    role: 'Full-stack & AI engineer',
    event: 'Mistral Worldwide Hackathon',
    liveUrl: 'https://luminae.qzz.io/',
    videoUrl: 'https://youtu.be/ODygWunOA6Y',
    repo: { visibility: 'public', url: 'https://github.com/RealDevRay/luminae' },
    techStack: ['Mistral OCR', 'Mistral models', 'FastAPI', 'Python', 'Next.js', 'TypeScript', 'Supabase', 'Redis (Upstash)'],
    cardTags: ['Mistral OCR', 'Multi-agent', 'FastAPI', 'Next.js'],
    proof: { value: '5 AI agents', label: '≈ $0.05 per paper (README estimate) · budget middleware caps spend' },
    highlights: [
      'Five agents: Methodology Critic, Dataset Auditor, Experiment Designer, Synthesis Agent, Grant Generator',
      'Mistral OCR and figure understanding for multi-format document ingestion',
      'Structured outputs, Redis caching and budget middleware to cap API spend',
    ],
    caseStudy: {
      problem:
        'Reviewing a paper\'s methodology, data and possible next experiments takes expert time. Students and small research teams benefit from a structured first pass before they spend that time.',
      users: 'Researchers, students and small research teams.',
      built: [
        'Document ingestion with Mistral OCR, including figures.',
        'Five specialised agents running over the parsed document: Methodology Critic, Dataset Auditor, Experiment Designer, Grant Generator and a Synthesis Agent that combines their findings.',
        'Structured model outputs so every agent returns predictable, renderable results.',
        'FastAPI backend, Next.js frontend, Supabase PostgreSQL and Redis (Upstash) caching.',
        'Budget middleware that tracks and limits API usage.',
      ],
      architecture: [
        { step: 'Ingest', detail: 'Upload → Mistral OCR and figure understanding.' },
        { step: 'Analyse', detail: 'Four specialist agents run over the parsed document.' },
        { step: 'Synthesise', detail: 'Synthesis Agent combines the specialist outputs.' },
        { step: 'Control', detail: 'Structured outputs, Redis caching and budget middleware.' },
        { step: 'Store & present', detail: 'Supabase PostgreSQL; Next.js interface.' },
      ],
      challenges: [
        {
          title: 'Orchestrating several agents',
          detail: 'Specialist agents work in parallel and a synthesis step reconciles their findings into one report.',
        },
        {
          title: 'Predictable output',
          detail: 'Structured outputs keep each agent\'s result in a consistent shape that the interface can render reliably.',
        },
        {
          title: 'Staying within a hackathon budget',
          detail: 'Caching avoids re-analysing the same paper, and budget middleware caps spend.',
        },
      ],
      results: [
        {
          label: 'Estimated cost',
          value: '≈ $0.05 per paper within a $15 hackathon budget',
          source: 'README estimate, not independently measured',
        },
      ],
      limitations: [
        'Outputs are AI-generated decision support. They are not verified research conclusions and can contain errors.',
        'Hackathon entry; no award or ranking is claimed.',
      ],
    },
  },
  {
    slug: 'autoresearcher',
    name: 'AutoResearcher',
    tagline: 'Seven-agent workflow that turns a prompt into a cited research report',
    summary:
      'Capstone project for Google\'s 5-Day AI Agents course: a hierarchical, seven-agent system built with the Vertex AI Agent Development Kit and Gemini. It researches the web with Tavily and compiles a citation-rich report to PDF with Pandoc and LaTeX.',
    categories: ['ai'],
    featured: true,
    order: 11,
    status: 'Course capstone',
    projectType: 'Course capstone',
    role: 'Full-stack & AI engineer',
    event: 'Google 5-Day AI Agents course',
    videoUrl: 'https://youtu.be/s5Sktg34uC0',
    repo: { visibility: 'public', url: 'https://github.com/rayklanderman/CapstoneProject-Autoresearcher' },
    techStack: ['Vertex AI ADK', 'Gemini 2.5 Pro', 'Gemini 2.5 Flash', 'Tavily', 'Pandoc', 'LaTeX', 'Jupyter'],
    cardTags: ['Vertex AI ADK', 'Gemini', 'Tavily', 'Pandoc/LaTeX'],
    proof: { value: '7 agents', label: 'Prompt → PDF in <10 min · 50+ sources · citation-rich (README)' },
    highlights: [
      'Seven-agent hierarchy: Supervisor, Researcher, FactChecker, Visualizer, Writer, Formatter, Compiler',
      'Vertex AI ADK for Python with Gemini 2.5 Pro/Flash; shared in-notebook MEMORY state',
      'Tavily for web research; Matplotlib for charts; Pandoc + LaTeX for PDF compilation',
      'Fact-checking agent cross-checks claims and statistics',
      'Structured academic writing: exec summary → conclusion with citations',
      'Kaggle/Colab runtime with platform secrets for API keys',
    ],
    caseStudy: {
      problem: 'Producing a sourced research report from a single question takes many manual steps.',
      users: 'Course project; applicable to anyone who needs a first-draft literature or market scan.',
      built: [
        'A seven-agent hierarchy built with the Vertex AI Agent Development Kit.',
        'Gemini 2.5 Pro and Flash for planning and writing; Tavily for web research.',
        'Pandoc and LaTeX to compile a citation-rich PDF.',
        'Shared in-notebook MEMORY dictionary for coordinated, stateful agent work.',
        'Visualizer agent generates Matplotlib charts (market forecast, risk matrix, trends).',
        'Formatter builds final Markdown with TOC and references; Compiler converts to PDF via Pandoc/LaTeX.',
      ],
      architecture: [
        { step: 'Supervisor', detail: 'Gemini 2.5 Pro; manages workflow, structured JSON task routing to specialist agents.' },
        { step: 'Researcher', detail: 'Gemini 2.5 Flash + Tavily; collects real, live web sources.' },
        { step: 'FactChecker', detail: 'Gemini 2.5 Pro + Tavily; cross-checks claims and statistics.' },
        { step: 'Visualizer', detail: 'Gemini 2.5 Flash + Python REPL; generates Matplotlib charts.' },
        { step: 'Writer', detail: 'Gemini 2.5 Pro; produces academic-grade sections.' },
        { step: 'Formatter', detail: 'Gemini 2.5 Flash; builds Markdown with TOC + references.' },
        { step: 'Compiler', detail: 'Pandoc + LaTeX; converts Markdown → PDF.' },
      ],
      challenges: [
        {
          title: 'Coordinating seven agents with shared state',
          detail: 'All agents share an in-notebook MEMORY dictionary, enabling coordinated, stateful work across the pipeline.',
        },
        {
          title: 'Ensuring citation accuracy and preventing hallucination',
          detail: 'Dedicated FactChecker agent cross-checks claims with Tavily; Supervisor enforces structured outputs.',
        },
        {
          title: 'End-to-end PDF generation in a notebook environment',
          detail: 'Pandoc + LaTeX compilation from Markdown; runtime dependencies managed in Kaggle/Colab.',
        },
      ],
      quality: [
        'Runs on Kaggle and Colab with platform secrets (no keys in code).',
        'Repository includes SECURITY.md, CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECRET_HANDLING.md.',
        'Architecture diagram included in repository.',
      ],
      limitations: [
        'Course capstone, not client or production work.',
        'AI-generated claims and citations should be independently verified; the system supports research analysis and does not replace independent verification or peer review.',
        'Dependent on external APIs (Gemini, Tavily) and runtime environment (Kaggle/Colab).',
      ],
    },
  },
  {
    slug: 'postshifterpro',
    name: 'PostShifterPro',
    tagline: 'Turns a link or article into platform-ready social and newsletter drafts',
    summary:
      'Paste a URL or article and get four platform-specific drafts: an X thread, a LinkedIn post, a newsletter section and an Instagram caption, generated with Groq-hosted Llama models and ready to copy.',
    categories: ['ai', 'web'],
    featured: false,
    order: 12,
    status: 'Live web app',
    projectType: 'Independent project',
    role: 'Full-stack & AI engineer',
    liveUrl: 'https://postshifterpro.qzz.io/',
    repo: { visibility: 'unknown' },
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Groq', 'Cheerio'],
    highlights: ['Content extraction with Cheerio', 'Four platform variants with one-click copy'],
    caseStudy: {
      problem: 'Repurposing one piece of writing for several platforms is repetitive manual work.',
      users: 'Writers, marketers and small teams publishing across social platforms.',
      built: [
        'URL and article ingestion with Cheerio.',
        'Groq-hosted Llama generation of four platform-specific variants.',
        'One-click copy and real-time feedback in the interface.',
      ],
      limitations: ['Generated drafts should be reviewed before publishing.'],
    },
  },
  {
    slug: 'live-interviewer',
    name: 'Live Interviewer',
    tagline: 'Generates scenario-based interview questions for any role',
    summary:
      'A Next.js app that produces context-rich, scenario-driven interview questions for a given job role. It supports several model providers, recovers from API errors and installs as a PWA.',
    categories: ['ai', 'web'],
    featured: false,
    order: 13,
    status: 'Live web app',
    projectType: 'Independent project',
    role: 'Full-stack & AI engineer',
    liveUrl: 'https://liveinterviewer.vercel.app/',
    repo: { visibility: 'private' },
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Mistral', 'Groq', 'PWA'],
    highlights: ['Multi-model support (Mistral and Groq-hosted models)', 'API error recovery; installable PWA'],
    caseStudy: {
      problem: 'Interview preparation often relies on generic question lists that do not match the role.',
      users: 'Job seekers and interviewers preparing role-specific questions.',
      built: [
        'Role-specific, scenario-driven question generation.',
        'Support for several model providers, with recovery when an API call fails.',
        'Installable PWA.',
      ],
      limitations: ['Generated questions are a starting point and should be reviewed.'],
    },
  },
  {
    slug: 'serenity-ai',
    name: 'SerenityAI',
    tagline: 'AI wellness companion for reflection and mood tracking',
    summary:
      'A wellness companion that offers supportive conversation, mood tracking and journaling insights through agent-based workflows written in JacLang with Groq-hosted models.',
    categories: ['ai', 'web'],
    featured: false,
    order: 14,
    status: 'Live web app',
    projectType: 'Independent project',
    role: 'Full-stack & AI engineer',
    liveUrl: 'https://serenityai.qzz.io/',
    repo: { visibility: 'private' },
    techStack: ['React', 'TypeScript', 'JacLang', 'Groq'],
    highlights: ['Agent-based conversation, mood tracking and journaling insights'],
    caseStudy: {
      problem: 'People want low-friction ways to reflect on mood and wellbeing between other forms of support.',
      users: 'Adults looking for a reflective journaling and mood-tracking companion.',
      built: [
        'Supportive conversation powered by Groq-hosted models.',
        'Mood tracking, journaling insights and pattern analysis.',
        'Agent logic written in JacLang.',
      ],
      limitations: ['A wellness tool, not a substitute for professional mental-health care.'],
    },
  },
  {
    slug: 'codebase-genius',
    name: 'Codebase Genius',
    tagline: 'Generates documentation from a GitHub repository',
    summary:
      'Analyses a GitHub codebase with LLMs to draft documentation, and visualises the code structure as a graph.',
    categories: ['ai'],
    featured: false,
    order: 15,
    status: 'Live demo',
    projectType: 'Independent project',
    role: 'Full-stack & AI engineer',
    liveUrl: 'https://geniuscodebase.streamlit.app/',
    liveNote: 'Hosted on Streamlit Community Cloud; the app may need a moment to wake up.',
    repo: { visibility: 'public', url: 'https://github.com/rayklanderman/jaseci-proj' },
    techStack: ['Python', 'Google Gemini API', 'Streamlit', 'NetworkX', 'FastAPI', 'TypeScript'],
    highlights: ['LLM-generated documentation from repository analysis', 'Graph view of code structure with NetworkX'],
    caseStudy: {
      problem: 'Documentation for unfamiliar codebases is often missing or out of date.',
      users: 'Developers onboarding onto a new repository.',
      built: [
        'Repository analysis and LLM-drafted documentation with the Gemini API.',
        'Graph-based code-structure visualisation with NetworkX.',
        'Streamlit interface backed by FastAPI.',
      ],
      limitations: ['Generated documentation is a draft and should be reviewed against the code.'],
    },
  },
  {
    slug: 'kazi-connect',
    name: 'Kazi Connect',
    tagline: 'AI-assisted job matching for job seekers',
    summary:
      'A job marketplace that uses AI to match job seekers with suitable opportunities, with CV analysis, skill assessment, application tracking and personalised recommendations.',
    categories: ['web', 'ai'],
    featured: false,
    order: 16,
    status: 'Live web app',
    projectType: 'Independent project',
    role: 'Full-stack & AI engineer',
    liveUrl: 'https://kazi-connect.vercel.app/',
    repo: { visibility: 'private' },
    techStack: ['Next.js', 'TypeScript', 'Firebase', 'OpenAI', 'PWA'],
    highlights: ['CV analysis and personalised job recommendations', 'Application tracking; installable PWA'],
    caseStudy: {
      problem: 'Job seekers spend a lot of time finding roles that actually match their skills.',
      users: 'Job seekers in Kenya.',
      built: [
        'AI-assisted matching between candidate profiles and opportunities.',
        'CV analysis, skill assessment and application tracking.',
        'Next.js PWA with a Firebase backend.',
      ],
      limitations: ['Matching suggestions are recommendations, not hiring decisions.'],
    },
  },
  {
    slug: 'urbanspark-ai',
    name: 'UrbanSpark AI',
    tagline: 'Creative assistant for young Kenyan entrepreneurs, in Sheng-English',
    summary:
      'A Flutter app concept for Kenyan entrepreneurs aged roughly 15–25. It turns a photo and a Sheng-English prompt into logo ideas, social posts, marketing copy, business suggestions and next steps.',
    categories: ['mobile', 'ai'],
    featured: false,
    order: 17,
    status: 'In development',
    projectType: 'Independent project',
    role: 'Full-stack & AI engineer',
    repo: { visibility: 'private' },
    techStack: ['Flutter', 'Dart', 'Riverpod', 'Supabase', 'Groq (multimodal)', 'Hive (offline cache)'],
    highlights: [
      'Image plus Sheng-English prompts for culturally relevant output',
      'Offline caching with Hive; Supabase backend',
    ],
    caseStudy: {
      problem:
        'Young entrepreneurs often lack the budget for branding and marketing help, and most AI tools do not understand Sheng.',
      users: 'Kenyan entrepreneurs aged roughly 15–25.',
      built: [
        'Flutter app with Riverpod state management.',
        'Multimodal prompts (image plus Sheng-English text) for logo concepts, social content, marketing copy and action steps.',
        'Hive offline caching and a Supabase backend.',
      ],
      limitations: ['In development and not publicly released.'],
    },
  },
];

export const sortedProjects = (): Project[] => [...PROJECTS].sort((a, b) => a.order - b.order);

export const featuredProjects = (): Project[] => sortedProjects().filter((p) => p.featured);

export const galleryProjects = (): Project[] => sortedProjects().filter((p) => !p.featured);

export const getProjectBySlug = (slug: string | undefined): Project | undefined =>
  slug ? PROJECTS.find((p) => p.slug === slug) : undefined;

export const projectPath = (slug: string): string => `/projects/${slug}`;

/** Previous/next navigation follows the display order. */
export const adjacentProjects = (slug: string): { prev?: Project; next?: Project } => {
  const list = sortedProjects();
  const index = list.findIndex((p) => p.slug === slug);
  if (index === -1) return {};
  return { prev: list[index - 1], next: list[index + 1] };
};

export const categoriesInUse = (projects: Project[]): ProjectCategory[] =>
  CATEGORY_ORDER.filter((c) => projects.some((p) => p.categories.includes(c)));

/** Repo URL suitable for a "View source" link; undefined unless the repo is public. */
export const publicRepoUrl = (project: Project): string | undefined =>
  project.repo.visibility === 'public' ? project.repo.url : undefined;