import React from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Commerce Local Digitalisé',
    description: (
      <>
        TokpaEnLigne digitalise le commerce local en rapprochant vendeurs et acheteurs.
      </>
    ),
  },
  {
    title: 'Plateforme Sécurisée',
    description: (
      <>
        Transactions sécurisées et interface simple pour tous les utilisateurs.
      </>
    ),
  },
  {
    title: 'Écosystème Inclusif',
    description: (
      <>
        Un écosystème qui inclut vendeurs, clients, livreurs et agents relais.
      </>
    ),
  },
];

function Feature({ title, description }) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <div className={styles.featureSvg} role="img" />
      </div>
      <h3 className={styles.featureTitle}>{title}</h3>
      <p className={styles.featureDescription}>{description}</p>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}