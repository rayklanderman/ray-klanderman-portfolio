import { FC, useState } from 'react';
import { useTranslation } from 'react-i18next';
import FlagshipCard from './FlagshipCard';
import ProjectCard from './ProjectCard';
import {
  CATEGORY_LABELS,
  ProjectCategory,
  categoriesInUse,
  featuredProjects,
  galleryProjects,
} from '../data/projects';
import './Projects.scss';

type Filter = 'all' | ProjectCategory;

const FLAGSHIP_PROJECTS = [
  { slug: 'ai-health-chat', logo: '/images/project-logos/ai-health-chat.webp' },
  { slug: 'tutalearn', logo: '/images/project-logos/tutalearn.webp' },
  { slug: 'sauti-mtaani-nairobi', logo: '/images/project-logos/sauti-mtaani-nairobi.svg' },
  { slug: 'devray-datalab-mcp', logo: '/images/project-logos/devray-datalab-mcp.webp' },
];

const Projects: FC = () => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<Filter>('all');

  const featured = featuredProjects();
  const gallery = galleryProjects();
  const categories = categoriesInUse([...featured, ...gallery]);

  const matches = (projectCategories: ProjectCategory[]) =>
    filter === 'all' || projectCategories.includes(filter);
  const visibleFeatured = featured.filter((p) => matches(p.categories));
  const visibleGallery = gallery.filter((p) => matches(p.categories));
  const visibleFlagship = FLAGSHIP_PROJECTS.flatMap(({ slug, logo }) => {
    const project = visibleFeatured.find((project) => project.slug === slug);
    return project ? [{ project, logo }] : [];
  });
  const remainingFeatured = visibleFeatured.filter(
    ({ slug }) => !visibleFlagship.some(({ project }) => project.slug === slug),
  );
  const total = visibleFeatured.length + visibleGallery.length;

  const filters: { id: Filter; label: string }[] = [
    { id: 'all', label: t('projects.filterAll') },
    ...categories.map((c) => ({ id: c, label: t(`projects.categories.${c}`, { defaultValue: CATEGORY_LABELS[c] }) })),
  ];

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <h2 id="projects-title" className="section-title">
          {t('projects.title')}
        </h2>
        <p className="section-subtitle">{t('projects.subtitle')}</p>

        <div className="project-filter">
          <div className="project-filter__buttons" role="group" aria-label={t('projects.filterLabel')}>
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                className="project-filter__btn"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
          <p className="project-filter__count" aria-live="polite">
            {t('projects.showing', { count: total })}
          </p>
        </div>

        {visibleFlagship.length > 0 && (
          <ul className="projects__flagship" role="list">
            {visibleFlagship.map(({ project, logo }) => (
              <li key={project.slug}>
                <FlagshipCard project={project} logo={logo} />
              </li>
            ))}
          </ul>
        )}

        {remainingFeatured.length > 0 && (
          <ul className="projects__featured" role="list">
            {remainingFeatured.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} variant="featured" />
              </li>
            ))}
          </ul>
        )}

        {visibleGallery.length > 0 && (
          <ul className="projects__gallery" role="list">
            {visibleGallery.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} variant="compact" />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default Projects;
