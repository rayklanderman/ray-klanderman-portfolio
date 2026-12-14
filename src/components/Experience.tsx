import { FC } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ROLES } from '../data/experience';
import { formatProfileDate, formatProfileRange } from '../data/profileDates';
import { getProjectBySlug, projectPath } from '../data/projects';
import './Experience.scss';

const Experience: FC = () => {
  const { t, i18n } = useTranslation();
  return (
    <section id="experience" className="section section--alt" aria-labelledby="experience-title">
      <div className="container">
        <h2 id="experience-title" className="section-title">{t('experience.title')}</h2>
        <ol className="timeline" role="list">
          {ROLES.map((entry) => {
            const { id, start, end, approximate } = entry;
            const period = start && (end
              ? formatProfileRange(start, end, i18n.language)
              : formatProfileDate(start, i18n.language));
            const highlights = t(`experience.highlights.${id}`, { returnObjects: true }) as string[];
            return (
              <li key={id} className="timeline__item" data-experience-id={id}>
                <article>
                  <p className="timeline__period mono">
                    {t(`experience.engagements.${entry.engagement}`)}
                    {period && <> · {approximate ? t('experience.approximate', { period }) : period}</>}
                  </p>
                  <h3 className="timeline__title">{i18n.language === 'en' ? entry.title : t(`experience.titles.${id}`)}</h3>
                  <p className="timeline__meta">
                    {entry.organisation}
                    {entry.location && <> · {t(`experience.locations.${id}`, { defaultValue: entry.location })}</>}
                  </p>
                  <ul className="timeline__highlights">
                    {highlights.map((text) => <li key={text}>{text}</li>)}
                  </ul>
                  {entry.relatedProjects && (
                    <ul className="timeline__related" role="list" aria-label={t('experience.related')}>
                      {entry.relatedProjects.map((slug) => (
                        <li key={slug}>
                          <Link className="text-link" to={projectPath(slug)}>{getProjectBySlug(slug)?.name}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
