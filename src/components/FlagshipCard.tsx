import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { FaExternalLinkAlt, FaGithub, FaLock, FaCode } from 'react-icons/fa';
import { projectPath, publicRepoUrl, Project } from '../data/projects';
import { localizeProject } from '../i18n/localizeProject';
import './FlagshipCard.scss';

interface FlagshipCardProps {
  project: Project;
  logo: string;
}

const FlagshipCard: FC<FlagshipCardProps> = ({ project: rawProject, logo }) => {
  const { t, i18n } = useTranslation();
  const project = localizeProject(rawProject, t, i18n.language);
  const repoUrl = publicRepoUrl(project);
  const isPrivate = project.repo.visibility === 'private';

  return (
    <article className="flagship-card" aria-labelledby={`flagship-${project.slug}-title`}>
      <div className="flagship-card__media">
        <img
          className="flagship-card__logo"
          data-project={project.slug}
          src={logo}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="flagship-card__content">
        <div className="flagship-card__meta">
          <span className="status-chip">{project.status}</span>
          <span className="flagship-card__type">{project.projectType}</span>
        </div>
        <h3 id={`flagship-${project.slug}-title`} className="flagship-card__title">
          <Link to={projectPath(project.slug)}>{project.name}</Link>
        </h3>
        <p className="flagship-card__tagline">{project.tagline}</p>
        {project.proof && (
          <p className="flagship-card__proof">
            <strong className="flagship-card__proof-value">{project.proof.value}</strong>
            <span className="flagship-card__proof-label">{project.proof.label}</span>
          </p>
        )}
        <p className="flagship-card__role">
          <FaCode aria-hidden="true" />
          <span>
            <span className="visually-hidden">{t('caseStudy.role')}: </span>
            {project.role}
          </span>
        </p>
        <ul className="tag-list flagship-card__tech" role="list" aria-label={t('projects.techLabel')}>
          {project.cardTags?.map((tech) => (
            <li key={tech} className="tag">{tech}</li>
          )) ?? project.techStack.slice(0, 4).map((tech) => (
            <li key={tech} className="tag">{tech}</li>
          ))}
        </ul>
        <div className="flagship-card__actions">
          <Link to={projectPath(project.slug)} className="btn btn--primary btn--small">
            {t('projects.caseStudy')}
          </Link>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              className="btn btn--secondary btn--small"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaExternalLinkAlt aria-hidden="true" /> {t('projects.liveApp')}
            </a>
          )}
          {repoUrl && (
            <a href={repoUrl} className="btn btn--secondary btn--small" target="_blank" rel="noopener noreferrer">
              <FaGithub aria-hidden="true" /> {t('projects.viewSource')}
            </a>
          )}
          {isPrivate && (
            <span className="source-private">
              <FaLock aria-hidden="true" /> {t('projects.sourcePrivate')}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export default FlagshipCard;
