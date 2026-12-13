// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { render, head, PRERENDER_ROUTES } from '../entry-server';

describe('prerendered HTML', () => {
  it('renders the home page content without JavaScript', () => {
    const html = render('/');
    expect(html).toContain('<h1');
    expect(html).toContain('Software &amp; AI Engineer');
    expect(html).toContain('href="/#projects">Explore projects</a>');
    expect(html).not.toContain('id="flagship"');
    expect(html).toContain('href="/projects/devray-datalab-mcp"');
    expect(html).toContain('id="contact"');
    expect(html).toContain('<label for="contact-email"');
  });

  it('renders every route with a single h1', () => {
    for (const route of PRERENDER_ROUTES) {
      const html = render(route);
      expect(html.match(/<h1[\s>]/g) ?? [], route).toHaveLength(1);
    }
  });

  it('never publishes contact details or outdated academic figures', () => {
    for (const route of PRERENDER_ROUTES) {
      const html = render(route) + head(route);
      expect(html, route).not.toMatch(/mailto:|tel:/);
      expect(html, route).not.toMatch(/[\w.+-]+@[\w-]+\.(com|org|net|ke|io|dev)\b/);
      expect(html, route).not.toMatch(/3\.95|\b(21|45)\s*(\/|of)\s*120/);
    }
  });

  it('shows the dated University of the People snapshot on the home page', () => {
    const html = render('/');
    expect(html).toContain('Academic snapshot, September 2026. GPA 3.98/4.00 with 57 of 120 credits earned.');
    expect(html).toContain('September 2025 · Expected October 2028');
    expect(html).toContain('Distinction · 73.36% average');
  });

  it('opens external links safely', () => {
    const html = render('/');
    const targets = html.match(/<a [^>]*target="_blank"[^>]*>/g) ?? [];
    expect(targets.length).toBeGreaterThan(0);
    for (const tag of targets) expect(tag).toMatch(/rel="noopener noreferrer"/);
  });

  it('puts the headline and key results in the crawlable HTML', () => {
    const home = render('/');
    expect(home).toContain('Software &amp; AI Engineer | Agentic AI &amp; MCP | Applied Machine Learning | Cloud &amp; Automation');
    expect(home).toContain('RMSE 0.82');
    expect(home).toContain('Human-reviewed AI');
    const caseStudy = render('/projects/eyesense');
    expect(caseStudy).toContain('Offline OCR');
    expect(caseStudy).toContain('Engineering highlights');
  });

  it('keeps all seventeen case studies and prerenders both Stanford portfolio cross-references', () => {
    expect(PRERENDER_ROUTES.filter((route) => route.startsWith('/projects/')).map((route) => route.split('/').pop()).sort()).toEqual([
      'devray-datalab-mcp', 'ai-health-chat', 'eyesense', 'movie-recommendation', 'profit-targeted-churn-retention',
      'gpt2-rewriting', 'bank-marketing-calibration', 'sauti-mtaani-nairobi', 'tutalearn', 'luminae', 'autoresearcher',
      'postshifterpro', 'live-interviewer', 'serenity-ai', 'codebase-genius', 'kazi-connect', 'urbanspark-ai',
    ].sort());
    expect(PRERENDER_ROUTES).toContain('/chat');
    expect(render('/chat')).toContain('<main id="main" class="chat-page">');
    for (const slug of ['gpt2-rewriting', 'bank-marketing-calibration']) {
      expect(render(`/projects/${slug}`)).toContain('href="https://pai.stanford.edu/pai1/portfolio/vkT4Pq7wygeZK6dn3nSriEKgOXG3"');
    }
  });
});
