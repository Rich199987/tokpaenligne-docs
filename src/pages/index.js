import React from 'react';
import Layout from '@theme/Layout';
import HomepageFeatures from '../components/HomepageFeatures';

function Homepage() {
  return (
    <Layout
      title="Bienvenue sur TokpaEnLigne"
      description="Documentation officielle de TokpaEnLigne, votre marketplace numérique."
    >
      <header className="hero hero--primary">
        <div className="container">
          <h1 className="hero__title">Bienvenue sur TokpaEnLigne</h1>
          <p className="hero__subtitle">Votre marketplace numérique dédiée au commerce local.</p>
        </div>
      </header>
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}

export default Homepage;