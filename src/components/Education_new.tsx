import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { EDUCATION } from '../data/education';
import { formatProfileDate } from '../data/profileDates';
import './Education_new.scss';

const Education: FC = () => {
  const { t, i18n } = useTranslation();
  const decimal = new Intl.NumberFormat(i18n.language, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <section id="education" className="section section--alt education-section" aria-labelledby="education-title">
      <div className="container">
        <h2 id="education-title" className="section-title">{t('education.title')}</h2>
        <ul className="education-timeline" role="list">
          {EDUCATION.map((record) => (
            <li className="education-card" key={record.id} data-education-id={record.id}>
              <span className="status-chip">{t(`education.${record.status}`)}</span>
              <h3>{t(`education.titles.${record.id}`, { defaultValue: record.title })}</h3>
              <p className="education-card__institution">{record.institution}</p>
              {record.started && record.expected && (
                <p className="education-card__date">{t('education.period', {
                  start: formatProfileDate(record.started, i18n.language),
                  expected: formatProfileDate(record.expected, i18n.language),
                })}</p>
              )}
              {record.completed && (
                <p className="education-card__date">{t('education.completedOn', {
                  date: formatProfileDate(record.completed, i18n.language),
                })}</p>
              )}
              {record.snapshot && <p>{t('education.snapshot', {
                ...record.snapshot,
                gpa: decimal.format(record.snapshot.gpa),
                scale: decimal.format(record.snapshot.scale),
                date: formatProfileDate(record.snapshot.at, i18n.language),
              })}</p>}
              {record.distinction && (
                <p>{t('education.distinction', { average: decimal.format(record.distinction.average) })}</p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Education;
