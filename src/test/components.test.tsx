import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { act, render, screen, within, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { setLanguage } from '../i18n/config';
import ProjectPage from '../pages/ProjectPage';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import CVRequestModal from '../components/CVRequestModal';
import Badges from '../components/Badges';
import Education from '../components/Education_new';
import Experience from '../components/Experience';
import { CREDENTIALS } from '../data/credentials';

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/projects/:slug" element={<ProjectPage />} />
      </Routes>
    </MemoryRouter>,
  );

describe('ProjectPage', () => {
  it('renders a case study with honest source labelling for a private repo', () => {
    renderAt('/projects/ai-health-chat');
    expect(screen.getByRole('heading', { level: 1, name: 'AI Health Chat' })).toBeInTheDocument();
    expect(screen.getAllByText('Source private').length).toBeGreaterThan(0);
    expect(screen.queryByRole('link', { name: /view source/i })).not.toBeInTheDocument();
    const live = screen.getByRole('link', { name: /live app/i });
    expect(live).toHaveAttribute('href', 'https://aihealthchat.qzz.io/');
    expect(live).toHaveAttribute('rel', expect.stringContaining('noopener'));
    expect(screen.getByRole('heading', { name: 'Limitations' })).toBeInTheDocument();
  });

  it('links public source code and shows the evidence for results', () => {
    renderAt('/projects/movie-recommendation');
    expect(screen.getByRole('link', { name: /view source/i })).toHaveAttribute(
      'href',
      'https://github.com/rayklanderman/mrp-2026',
    );
    const table = screen.getByRole('table');
    expect(within(table).getAllByText(/public leaderboard/i).length).toBeGreaterThan(0);
  });

  it('shows a not-found state for unknown projects', () => {
    renderAt('/projects/not-a-project');
    expect(screen.getByRole('heading', { level: 1, name: 'Project not found' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'AI Health Chat' })).toHaveAttribute('href', '/projects/ai-health-chat');
  });
});

describe('Projects filter', () => {
  it('shows each project once and filters all cards under one Projects heading', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Projects />
      </MemoryRouter>,
    );
    const all = screen.getByRole('button', { name: 'All' });
    expect(all).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByRole('heading', { level: 2 })).toEqual([
      screen.getByRole('heading', { name: 'Projects', level: 2 }),
    ]);
    const cards = screen.getAllByRole('heading', { level: 3 });
    expect(cards).toHaveLength(17);
    expect(new Set(cards.map((card) => card.textContent)).size).toBe(17);
    expect(cards.slice(0, 4).map((card) => card.textContent)).toEqual([
      'AI Health Chat',
      'TutaLearn',
      'Sauti Mtaani Nairobi',
      'DevRay DataLab MCP',
    ]);
    expect(screen.getByText('Showing 17 projects')).toBeInTheDocument();

    const ml = screen.getByRole('button', { name: 'Machine Learning & Data' });
    await user.click(ml);
    expect(ml).toHaveAttribute('aria-pressed', 'true');
    expect(all).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByText('Showing 5 projects')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Movie Recommendation Project' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'DevRay DataLab MCP' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'AI Health Chat' })).not.toBeInTheDocument();

    await user.click(all);
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(17);
  });
});

describe('professional records', () => {
  it('gives experience, formal education and each credential one primary location', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <MemoryRouter><Experience /><Education /><Badges /></MemoryRouter>,
    );
    const experience = screen.getByRole('region', { name: 'Experience' });
    const education = screen.getByRole('region', { name: 'Education' });
    const credentials = screen.getByRole('region', { name: 'Certifications & Training' });
    expect(experience.querySelectorAll('[data-experience-id]')).toHaveLength(4);
    expect(education.querySelectorAll('[data-education-id]')).toHaveLength(2);
    expect(experience).not.toHaveTextContent(/Stanford|ALX|Bachelor of Science/);
    expect(education).not.toHaveTextContent(/Probability for AI|Cloud Architect|ALX/);
    expect(container.querySelector('section#education-training')).toBeNull();

    const cards = Array.from(credentials.querySelectorAll<HTMLElement>('[data-credential-id]'));
    expect(cards).toHaveLength(CREDENTIALS.length);
    expect(new Set(cards.map((item) => item.dataset.credentialId)).size).toBe(cards.length);
    const stanford = credentials.querySelector<HTMLElement>('[data-credential-id="stanford_pai"]')!;
    expect(within(stanford).getByRole('link', { name: /Verify Certificate/ })).toHaveAttribute('href', 'https://pai.stanford.edu/pai1/certificate/x90tlv');
    expect(within(stanford).getByRole('link', { name: /Explore Project Portfolio/ })).toHaveAttribute('href', 'https://pai.stanford.edu/pai1/portfolio/vkT4Pq7wygeZK6dn3nSriEKgOXG3');
    expect(stanford).toHaveTextContent('Non-credit Certificate of Completion');
    const summary = within(credentials).getByText('ALX Africa', { selector: 'summary span' });
    const details = summary.closest('details')!;
    expect(details.open).toBe(false);
    await user.click(summary);
    expect(details.open).toBe(true);
    expect(within(details).getByText('ALX Data Science')).toBeVisible();
    expect(within(details).getByText('ALX Data Analytics')).toBeVisible();
  });

  it('keeps identical record IDs and localizes status and dates across languages', async () => {
    const { container } = render(<MemoryRouter><Education /><Badges /></MemoryRouter>);
    const recordIds = () => Array.from(container.querySelectorAll('[data-credential-id], [data-education-id]'))
      .map((record) => record.getAttribute('data-credential-id') ?? record.getAttribute('data-education-id'));
    const englishRecords = recordIds();
    try {
      await act(() => setLanguage('fr', false));
      expect(recordIds()).toEqual(englishRecords);
      const education = screen.getByRole('region', { name: 'Diplômes' });
      expect(education).toHaveTextContent('En cours');
      expect(education).toHaveTextContent('septembre 2026');
      expect(screen.getByRole('region', { name: 'Certifications et formations' })).toHaveTextContent('Expire le 15 juillet 2028');
      await act(() => setLanguage('nl', false));
      expect(recordIds()).toEqual(englishRecords);
      expect(screen.getByRole('region', { name: 'Opleiding' })).toHaveTextContent('In uitvoering');
      expect(screen.getByRole('region', { name: 'Certificeringen en trainingen' })).toHaveTextContent('Geldig tot 15 juli 2028');
    } finally {
      await act(() => setLanguage('en', false));
    }
  });
});

describe('Contact form', () => {
  const fetchMock = vi.fn();
  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
  });
  afterEach(() => vi.unstubAllGlobals());

  const fill = async (user: ReturnType<typeof userEvent.setup>) => {
    await user.type(screen.getByLabelText('Name'), 'Ada');
    await user.type(screen.getByLabelText('Email'), 'ada@example.com');
    await user.type(screen.getByLabelText('Message'), 'Hello there');
  };

  it('has labelled fields and submits JSON to Formspree', async () => {
    fetchMock.mockResolvedValue(new Response('{}', { status: 200 }));
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Contact />
      </MemoryRouter>,
    );
    await fill(user);
    await user.click(screen.getByRole('button', { name: 'Send Message' }));

    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/message was sent/i));
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('https://formspree.io/f/mnnpbdzv');
    expect(JSON.parse(init.body)).toMatchObject({ name: 'Ada', email: 'ada@example.com', message: 'Hello there' });
    expect(screen.getByLabelText('Name')).toHaveValue('');
  });

  it('reports missing fields without sending', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Contact />
      </MemoryRouter>,
    );
    await user.click(screen.getByRole('button', { name: 'Send Message' }));
    expect(screen.getByRole('status')).toHaveTextContent(/fill in your name/i);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('silently drops submissions that fill the honeypot', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <MemoryRouter>
        <Contact />
      </MemoryRouter>,
    );
    await fill(user);
    fireEvent.change(container.querySelector('input[name="_gotcha"]')!, { target: { value: 'bot' } });
    await user.click(screen.getByRole('button', { name: 'Send Message' }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/message was sent/i));
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('shows an error when the service fails', async () => {
    fetchMock.mockResolvedValue(new Response('{}', { status: 500 }));
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Contact />
      </MemoryRouter>,
    );
    await fill(user);
    await user.click(screen.getByRole('button', { name: 'Send Message' }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/failed to send/i));
  });
});

describe('CV request dialog', () => {
  it('is a labelled modal dialog that focuses the email field and closes on Escape', async () => {
    const onClose = vi.fn();
    const user = userEvent.setup();
    render(<CVRequestModal onClose={onClose} />);
    const dialog = screen.getByRole('dialog', { name: 'Request my CV' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(screen.getByLabelText('Your email')).toHaveFocus();
    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('keeps keyboard focus inside the dialog', async () => {
    const user = userEvent.setup();
    render(<CVRequestModal onClose={() => undefined} />);
    const close = screen.getByRole('button', { name: 'Close' });
    const cancel = screen.getByRole('button', { name: 'Cancel' });
    cancel.focus();
    await user.tab();
    expect(close).toHaveFocus();
  });
});
