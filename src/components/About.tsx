import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import './About.scss';

const About: FC = () => {
  const { t } = useTranslation();
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <span id="profile" className="anchor-alias" aria-hidden="true" />
      <div className="container">
        <h2 id="about-title" className="section-title">{t('about.title')}</h2>
        <p className="about__lead">{t('about.summary')}</p>
      </div>
    </section>
  );
};

export default About;
