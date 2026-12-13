import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { EXPERTISE } from '../data/expertise';
import { getProjectBySlug, projectPath } from '../data/projects';
import './Expertise.scss';

const Expertise: FC = () => {
  const { t } = useTranslation();

  return (
    <section id="expertise" className="section" aria-labelledby="expertise-title">
      <div className="container">
        <h2 id="expertise-title" className="section-title">{t('expertise.title')}</h2>
        <div className="expertise-grid">
          {EXPERTISE.map((group) => (
            <article key={group.id} className="expertise-card" aria-labelledby={`expertise-${group.id}`}>
              <h3 id={`expertise-${group.id}`}>{t(`expertise.groups.${group.id}.title`)}</h3>
              <p>{t(`expertise.groups.${group.id}.description`)}</p>
              <ul className="tag-list" role="list">
                {group.skills.map((skill) => <li key={skill} className="tag">{skill}</li>)}
              </ul>
              <ul className="expertise-card__evidence" role="list" aria-label={t('expertise.evidence')}>
                {group.evidence.map((slug) => (
                  <li key={slug}><Link className="text-link" to={projectPath(slug)}>{getProjectBySlug(slug)?.name}</Link></li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;
