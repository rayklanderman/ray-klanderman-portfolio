/** Tools and practices demonstrated in the linked projects or explicitly identified training. */
export interface ExpertiseGroup {
  id: string;
  skills: readonly string[];
  evidence: readonly string[];
}

export const EXPERTISE: readonly ExpertiseGroup[] = [
  {
    id: 'engineering',
    skills: ['Python', 'TypeScript', 'JavaScript', 'Dart', 'SQL', 'HTML & CSS', 'React / Next.js', 'Node.js', 'FastAPI', 'Flutter'],
    evidence: ['tutalearn', 'eyesense'],
  },
  {
    id: 'ai',
    skills: ['MCP / FastMCP', 'Google ADK', 'Groq', 'Mistral AI', 'Gemini', 'OpenRouter'],
    evidence: ['ai-health-chat', 'autoresearcher', 'devray-datalab-mcp'],
  },
  {
    id: 'ml',
    skills: ['pandas / NumPy', 'scikit-learn', 'LightGBM / XGBoost', 'PyTorch', 'Optuna', 'Jupyter'],
    evidence: ['movie-recommendation', 'bank-marketing-calibration', 'profit-targeted-churn-retention'],
  },
  {
    id: 'cloud',
    skills: ['Cloudflare Workers', 'Vercel', 'Supabase / PostgreSQL', 'Redis', 'Git / GitHub Actions', 'PyPI', 'ONNX'],
    evidence: ['luminae', 'devray-datalab-mcp'],
  },
  {
    id: 'quality',
    skills: ['Vitest', 'pytest', 'Flutter Test'],
    evidence: ['sauti-mtaani-nairobi', 'eyesense'],
  },
];
