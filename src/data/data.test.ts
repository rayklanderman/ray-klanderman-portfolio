// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  PROJECTS,
  CATEGORY_ORDER,
  adjacentProjects,
  categoriesInUse,
  featuredProjects,
  getProjectBySlug,
  publicRepoUrl,
} from './projects';
import { ROLES } from './experience';
import { EDUCATION } from './education';
import { CREDENTIALS } from './credentials';
import en from '../i18n/en.json';
import fr from '../i18n/fr.json';
import nl from '../i18n/nl.json';
import { EXPERTISE } from './expertise';
import { CV_PUBLIC_URL, LINKS, SHOWCASE, showcaseEmbedUrl } from './site';
import { existsSync } from 'node:fs';

describe('demo video showcase', () => {
  it('uses the "My Projects in Action" playlist', () => {
    expect(LINKS.showcasePlaylist).toBe('https://www.youtube.com/playlist?list=PLJa0i7fpyLmA');
    expect(showcaseEmbedUrl('abc')).toMatch(/^https:\/\/www\.youtube-nocookie\.com\/embed\/abc\?list=PLJa0i7fpyLmA&/);
  });

  it('links every video to its case study, with self-hosted thumbnails where available', () => {
    for (const video of SHOWCASE.videos) {
      const project = getProjectBySlug(video.project);
      expect(project, video.id).toBeDefined();
      expect(project!.videoUrl).toBe(`https://youtu.be/${video.id}`);
      // Only check for thumbnails that exist in the repo
      if (['Ic3GXYO-cS0', 'xKE3hNbTLGs', 'ODygWunOA6Y', 's5Sktg34uC0'].includes(video.id)) {
        for (const suffix of ['', '-sm']) {
          expect(existsSync(`public/images/showcase/${video.id}${suffix}.jpg`), `${video.id}${suffix}`).toBe(true);
        }
      }
    }
  });
});

const OWNER_LIVE_URLS: Record<string, string> = {
  'ai-health-chat': 'https://aihealthchat.qzz.io/',
  tutalearn: 'https://tutalearn.qzz.io/',
  luminae: 'https://luminae.qzz.io/',
  postshifterpro: 'https://postshifterpro.qzz.io/',
  'live-interviewer': 'https://liveinterviewer.vercel.app/',
  'sauti-mtaani-nairobi': 'https://www.sautimtaani.site/',
  'kazi-connect': 'https://kazi-connect.vercel.app/',
};

const PRIVATE_REPO_NAMES = ['ai-health-chat', 'tutalearn', 'Serenity-AI', 'live-interviewer', 'kazi-connect', 'UrbanSpark'];
const PRIVATE_REPO_PATHS = [
  ...PRIVATE_REPO_NAMES.map((name) => `github.com/rayklanderman/${name}`),
  'github.com/RealDevRay/Sauti-Mtaani-Nairobi',
];

describe('project registry', () => {
  it('has unique, URL-safe slugs', () => {
    const slugs = PROJECTS.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    slugs.forEach((slug) => expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/));
  });

  it('keeps the eleven featured case studies in the agreed order', () => {
    expect(featuredProjects().map((p) => p.slug)).toEqual([
      'devray-datalab-mcp',
      'ai-health-chat',
      'eyesense',
      'movie-recommendation',
      'profit-targeted-churn-retention',
      'gpt2-rewriting',
      'bank-marketing-calibration',
      'sauti-mtaani-nairobi',
      'tutalearn',
      'luminae',
      'autoresearcher',
    ]);
  });

  it('keeps every owner-confirmed live URL on the right project', () => {
    for (const [slug, url] of Object.entries(OWNER_LIVE_URLS)) {
      expect(getProjectBySlug(slug)?.liveUrl).toBe(url);
    }
  });

  it('uses only https links and no placeholders', () => {
    for (const p of PROJECTS) {
      for (const url of [p.liveUrl, p.videoUrl, p.repo.url].filter(Boolean) as string[]) {
        expect(url).toMatch(/^https:\/\//);
        expect(url).not.toContain('#');
      }
    }
  });

  it('never exposes a repository URL unless the repo is public', () => {
    for (const p of PROJECTS) {
      if (p.repo.visibility !== 'public') {
        expect(p.repo.url).toBeUndefined();
        expect(publicRepoUrl(p)).toBeUndefined();
      }
      const serialised = JSON.stringify(p);
      for (const repoPath of PRIVATE_REPO_PATHS) {
        expect(serialised).not.toContain(repoPath);
      }
    }
  });

  it('gives every project an explicit role', () => {
    for (const p of PROJECTS) {
      expect(p.role, p.slug).toMatch(/engineer|author|researcher|member/i);
    }
  });

  it('has no APK or Play Store links', () => {
    expect(JSON.stringify(PROJECTS)).not.toMatch(/\.apk|play\.google\.com/i);
  });

  it('labels the source of every reported result', () => {
    for (const p of PROJECTS) {
      for (const r of p.caseStudy.results ?? []) {
        expect(r.source.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('describes the leaderboard RMSE as a public-leaderboard figure', () => {
    const mrp = getProjectBySlug('movie-recommendation')!;
    const rmse = mrp.caseStudy.results!.find((r) => r.value === '0.82')!;
    expect(rmse.source).toMatch(/public leaderboard/i);
  });

  it('gives every featured card one sourced key result and at most four tags', () => {
    for (const p of featuredProjects()) {
      expect(p.proof, p.slug).toBeDefined();
      expect(p.proof!.value.length, p.slug).toBeLessThanOrEqual(40);
      expect(p.cardTags?.length, p.slug).toBeGreaterThan(0);
      expect(p.cardTags!.length, p.slug).toBeLessThanOrEqual(4);
    }
    expect(getProjectBySlug('movie-recommendation')!.proof!.label).toMatch(/public leaderboard/i);
    expect(getProjectBySlug('luminae')!.proof!.label).toMatch(/estimate/i);
  });

  it('avoids banned or unsupported claims', () => {
    const text = JSON.stringify(PROJECTS).toLowerCase();
    for (const phrase of ['clinically validated diagnostic', 'enterprise-grade', 'secure by design', 'hallucination-free', 'no automated test']) {
      expect(text).not.toContain(phrase);
    }
    expect(getProjectBySlug('luminae')!.award).toBeUndefined();
  });

  it('only shows category filters that have projects', () => {
    expect(categoriesInUse(PROJECTS)).toEqual(CATEGORY_ORDER);
    expect(categoriesInUse([getProjectBySlug('movie-recommendation')!])).toEqual(['ml']);
  });

  it('links previous and next projects in display order', () => {
    expect(adjacentProjects('devray-datalab-mcp').prev).toBeUndefined();
    expect(adjacentProjects('devray-datalab-mcp').next?.slug).toBe('ai-health-chat');
    expect(adjacentProjects('ai-health-chat').prev?.slug).toBe('devray-datalab-mcp');
    expect(adjacentProjects('ai-health-chat').next?.slug).toBe('eyesense');
    expect(adjacentProjects('autoresearcher').prev?.slug).toBe('luminae');
    expect(adjacentProjects('urbanspark-ai').next).toBeUndefined();
    expect(adjacentProjects('unknown')).toEqual({});
  });
});

describe('profile data', () => {
  it('keeps training separate from professional roles', () => {
    expect(ROLES.map((r) => r.organisation)).not.toContain('ALX Africa');
    expect(ROLES.map((r) => r.organisation)).not.toContain('Power Learn Project');
    expect(ROLES.map((r) => r.organisation)).not.toContain('Stanford University');
    expect(ROLES.map((r) => r.organisation)).not.toContain('University of Tokyo');
    expect(ROLES.map((r) => r.organisation)).not.toContain('University of the People');
    expect(ROLES.map((r) => r.organisation)).not.toContain('Management University of Africa');
    expect(CREDENTIALS.some((r) => r.provider === 'alx')).toBe(true);
    expect(CREDENTIALS.some((r) => r.provider === 'plp')).toBe(true);
    expect(ROLES.map(({ id }) => id)).toEqual(['devray', 'chai', 'pap', 'nwr']);
    expect(new Set(ROLES.map(({ id }) => id)).size).toBe(ROLES.length);
  });

  it('uses the corrected engagements and omits unknown independent start dates', () => {
    expect(ROLES.find((r) => r.id === 'nwr')).toMatchObject({
      title: 'Media Strategist / Digital Media', start: '2019', end: '2026', approximate: true,
    });
    expect(ROLES.find((r) => r.id === 'pap')).toMatchObject({
      title: 'Media Specialist', engagement: 'contract', start: '2025-07', end: '2025-08',
    });
    expect(ROLES.find((r) => r.id === 'chai')?.engagement).toBe('project');
    expect(ROLES.find((r) => r.id === 'devray')?.start).toBeUndefined();
  });

  it('links related projects that exist', () => {
    for (const entry of ROLES) {
      for (const slug of entry.relatedProjects ?? []) {
        expect(getProjectBySlug(slug)).toBeDefined();
      }
    }
    for (const group of EXPERTISE) {
      for (const slug of group.evidence) expect(getProjectBySlug(slug)).toBeDefined();
    }
    for (const record of CREDENTIALS) {
      if (record.relatedProject) expect(getProjectBySlug(record.relatedProject)).toBeDefined();
    }
    for (const project of PROJECTS) {
      const id = project.caseStudy.trainingCredential;
      if (id) expect(CREDENTIALS.find((record) => record.id === id)?.portfolioUrl).toBeDefined();
    }
  });

  it('keeps only a current degree and a completed diploma in formal education', () => {
    expect(EDUCATION).toHaveLength(2);
    expect(EDUCATION.find((r) => r.id === 'uopeople')).toMatchObject({
      kind: 'degree', status: 'inProgress', expected: '2028-10', snapshot: { at: '2026-09', creditsEarned: 57 },
    });
    expect(EDUCATION.find((r) => r.id === 'mua')).toMatchObject({
      kind: 'diploma', status: 'completed', completed: '2024', distinction: { average: 73.36 },
    });
  });

  it('does not duplicate record IDs, issuer credential identifiers or individual verification links', () => {
    const ids = [...ROLES, ...EDUCATION, ...CREDENTIALS].map((record) => record.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const field of ['credentialId', 'url'] as const) {
      const values = CREDENTIALS.flatMap((record) => record[field] ?? []);
      expect(new Set(values).size).toBe(values.length);
    }
  });

  it('preserves the earned professional certifications and separates training', () => {
    const certified = CREDENTIALS.filter(({ kind }) => kind === 'certification');
    expect(certified.map(({ id }) => id)).toEqual(['google_pca', 'linux_kcna', 'oracle_cloud']);
    expect(certified.every(({ status }) => status === 'certified')).toBe(true);
    expect(certified.map(({ expires }) => expires)).toEqual(['2028-07-15', '2028-04-25', '2027-10-30']);
    expect(certified[2].title).toBe('Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate');
    expect(CREDENTIALS.find(({ id }) => id === 'linux_lfs250')?.kind).toBe('course');
  });

  it('retains the dated programme awards and the two Stanford verification URLs', () => {
    const byId = new Map(CREDENTIALS.map((record) => [record.id, record]));
    expect(byId.get('worldquant_data_science')).toMatchObject({ kind: 'programme', status: 'completed', issued: '2026-01-25' });
    expect(byId.get('mckinsey_forward')).toMatchObject({ kind: 'programme', status: 'completed', issued: '2026-06-23' });
    expect(byId.get('alx_data_science')).toMatchObject({ completed: '2026-04-17', status: 'completed' });
    expect(byId.get('alx_data_analytics')).toMatchObject({ completed: '2025-09-22', status: 'completed' });
    expect(byId.get('ouk_generative_ai')).toMatchObject({
      title: 'Building Generative AI Applications', kind: 'programme', status: 'completed', issued: '2026-02-21',
    });
    expect(byId.get('tokyo_gci')).toMatchObject({ status: 'projectDocumented', relatedProject: 'profit-targeted-churn-retention' });
    expect(byId.get('stanford_pai')).toMatchObject({
      kind: 'programme', primary: true, status: 'completed', credentialId: 'x90tlv',
      url: 'https://pai.stanford.edu/pai1/certificate/x90tlv',
      portfolioUrl: 'https://pai.stanford.edu/pai1/portfolio/vkT4Pq7wygeZK6dn3nSriEKgOXG3',
    });
    expect(CREDENTIALS.filter(({ title }) => title === 'Probability for AI')).toHaveLength(1);
  });

  it('uses the same factual records and covers their localized presentation in all three languages', () => {
    for (const locale of [en, fr, nl]) {
      expect(locale.education).not.toHaveProperty('items');
      expect(locale.badges).not.toHaveProperty('platforms');
      expect(Object.keys(locale.experience.highlights).sort()).toEqual(ROLES.map(({ id }) => id).sort());
      for (const details of Object.values(locale.experience.highlights)) expect(details.length).toBeGreaterThanOrEqual(3);
      expect(Object.keys(locale.expertise.groups).sort()).toEqual(EXPERTISE.map(({ id }) => id).sort());
      expect(Object.keys(locale.badges.status).sort()).toEqual(Object.keys(en.badges.status).sort());
      expect(locale.badges.notes.stanford_pai).toBeTruthy();
    }
    for (const record of CREDENTIALS) {
      if (record.asset) expect(existsSync(`public/badges/${record.asset}`), record.id).toBe(true);
    }
  });

  it('does not list unverified vector databases or frameworks', () => {
    const skills = EXPERTISE.flatMap((g) => g.skills).join(' ');
    for (const tool of ['Pinecone', 'Weaviate', 'Qdrant', 'LangChain', 'LlamaIndex']) {
      expect(skills).not.toContain(tool);
    }
  });

  it('uses the correct LinkedIn profile and no public CV until one is approved', () => {
    expect(LINKS.linkedin).toBe('https://www.linkedin.com/in/rayklanderman/');
    expect(CV_PUBLIC_URL).toBeNull();
  });
});
