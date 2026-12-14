import { FC } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { CREDENTIALS, CredentialRecord, credentialIssuer, credentialPeriod } from '../data/credentials';
import { formatProfileDate } from '../data/profileDates';
import { projectPath } from '../data/projects';
import './Badges.scss';

const certifications = CREDENTIALS.filter((record) => record.kind === 'certification');
const programmes = CREDENTIALS.filter((record) => record.primary);
const collections = new Map<string, CredentialRecord[]>();
for (const record of CREDENTIALS) {
  if (record.kind === 'certification' || record.primary) continue;
  const issuer = credentialIssuer(record);
  const records = collections.get(issuer) ?? [];
  records.push(record);
  collections.set(issuer, records);
}

const CredentialLogo: FC<{ record: CredentialRecord }> = ({ record }) => record.asset ? (
  <span className="credential-logo" data-thumbnail={record.thumbnail}>
    <img src={`/badges/${record.asset}`} alt="" loading="lazy" decoding="async" />
  </span>
) : null;

const ExternalAction: FC<{ url: string; label: string; title: string }> = ({ url, label, title }) => {
  const { t } = useTranslation();
  return (
    <a href={url} className="text-link credential-action" target="_blank" rel="noopener noreferrer">
      {label} <FaExternalLinkAlt aria-hidden="true" />
      <span className="visually-hidden"> ({title}, {t('common.newTab')})</span>
    </a>
  );
};

const CredentialDates: FC<{ record: CredentialRecord }> = ({ record }) => {
  const { t, i18n } = useTranslation();
  const period = credentialPeriod(record, i18n.language);
  const issued = record.issued && formatProfileDate(record.issued, i18n.language);
  const expires = record.expires && formatProfileDate(record.expires, i18n.language);
  return (
    <>
      {period && <span>{record.issued && !record.completed ? t('badges.issuedOn', { date: period }) : period}</span>}
      {issued && record.completed && <span>{t('badges.issuedOn', { date: issued })}</span>}
      {expires && <span>{t('badges.expiresOn', { date: expires })}</span>}
    </>
  );
};

const PrimaryCredential: FC<{ record: CredentialRecord }> = ({ record }) => {
  const { t } = useTranslation();
  const notes = t(`badges.notes.${record.id}`, { defaultValue: '' });
  return (
    <li className="credential-card" data-credential-id={record.id}>
      <div className="credential-card__head">
        <CredentialLogo record={record} />
        <div>
          <p className="credential-card__issuer">{credentialIssuer(record)}</p>
          <h4>{record.title}</h4>
        </div>
      </div>
      <div className="credential-meta">
        <span className="status-chip">{t(`badges.status.${record.status}`)}</span>
        <CredentialDates record={record} />
      </div>
      {notes && <p className="credential-note">{notes}</p>}
      {(record.credentialId || record.badge) && (
        <p className="credential-note">
          {record.credentialId && t('badges.credentialId', { id: record.credentialId })}
          {record.credentialId && record.badge && ' · '}
          {record.badge && t('badges.projectBadge', { badge: record.badge })}
        </p>
      )}
      <div className="credential-actions">
        {record.url && <ExternalAction url={record.url} label={t('badges.verify')} title={record.title} />}
        {record.portfolioUrl && <ExternalAction url={record.portfolioUrl} label={t('badges.portfolio')} title={record.title} />}
      </div>
    </li>
  );
};

const Badges: FC = () => {
  const { t } = useTranslation();
  return (
    <section id="credentials" className="section badges-section" aria-labelledby="credentials-title">
      <span id="badges" className="anchor-alias" aria-hidden="true" />
      <span id="education-training" className="anchor-alias" aria-hidden="true" />
      <div className="container">
        <h2 id="credentials-title" className="section-title">{t('badges.title')}</h2>
        <h3 className="credential-group-title">{t('badges.professional')}</h3>
        <ul className="platforms-grid" role="list">
          {certifications.map((record) => <PrimaryCredential key={record.id} record={record} />)}
        </ul>
        <h3 className="credential-group-title">{t('badges.programmes')}</h3>
        <ul className="platforms-grid" role="list">
          {programmes.map((record) => <PrimaryCredential key={record.id} record={record} />)}
        </ul>
        <h3 className="credential-group-title">{t('badges.additional')}</h3>
        <div className="credential-collections">
          {Array.from(collections, ([issuer, records]) => (
            <details key={issuer} className="credential-collection">
              <summary><span>{issuer}</span> <span className="credential-collection__count">{t('badges.count', { count: records.length })}</span></summary>
              <ul role="list" className="credential-collection__list">
                {records.map((record) => {
                  const notes = t(`badges.notes.${record.id}`, { defaultValue: '' });
                  return (
                    <li key={record.id} className="credential-row" data-credential-id={record.id}>
                      <CredentialLogo record={record} />
                      <div>
                        <h4>{record.title}</h4>
                        <p className="credential-meta">
                          <span>{t(`badges.kind.${record.kind}`)}</span>
                          <span>{t(`badges.status.${record.status}`)}</span>
                          <CredentialDates record={record} />
                        </p>
                        {notes && <p className="credential-note">{notes}</p>}
                        {record.url && <ExternalAction url={record.url} label={t('badges.verify')} title={record.title} />}
                        {record.relatedProject && (
                          <Link className="text-link" to={projectPath(record.relatedProject)}>{t('badges.relatedProject')}</Link>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Badges;
