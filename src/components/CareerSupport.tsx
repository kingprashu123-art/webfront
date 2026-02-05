import React from 'react';
import { careerSupportResources } from '../data/resourceImages';
import '../styles/careerSupport.css';

const CareerSupport: React.FC = () => {
  return (
    <section className="career-support-section">
      <h2 className="career-title">Career Support</h2>

      <div className="career-cards">
        {careerSupportResources.map((item) => (
          <div className="career-card" key={item.id}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CareerSupport;
