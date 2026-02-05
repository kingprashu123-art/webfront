/**
 * Web Insight Component
 * 
 * New integrated section for Career Support page
 * Displays career support features in a clean 4-card grid layout
 * Follows existing design patterns and styles from Career Support page
 * 
 * Design: Yellow (highlights) + Black (text) + White (backgrounds)
 * Layout: 4-column grid with feature cards
 * Animations: Smooth fade-in on scroll (using existing Framer Motion patterns)
 */

import { motion } from 'framer-motion';

interface FeatureItem {
  icon: string;
  title: string;
  description: string;
}

const features: FeatureItem[] = [
  {
    icon: '👥',
    title: 'Career Mentorship',
    description: 'Personalized mentoring sessions with industry experts to guide career planning, skill development, and professional growth.',
  },
  {
    icon: '📄',
    title: 'Resume & Portfolio Building',
    description: 'Professional resume crafting, portfolio development, and profile optimization to help learners stand out.',
  },
  {
    icon: '🎤',
    title: 'Interview Preparation',
    description: 'Mock interviews, technical assessments, and communication training to boost confidence.',
  },
  {
    icon: '🎯',
    title: 'Placement Assistance',
    description: 'Job referrals, hiring partner connections, and placement support to help learners secure meaningful opportunities.',
  },
];

export default function WebInsight() {
  return (
    <section className="web-insight-section">
      {/* Header */}
      <div className="web-insight-header">
        <motion.div
          className="header-content"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="insight-title">Career Support at Hyntrixx</h2>
          <p className="insight-subtitle">Guiding learners from education to employment.</p>
          <div className="insight-divider"></div>
          <p className="insight-description">
            At Hyntrixx, our Career Support program is designed to help students and professionals confidently transition into real-world careers. We provide structured guidance, personalized mentorship, and practical tools to ensure every learner is job-ready.
          </p>
        </motion.div>
      </div>

      {/* Features Grid */}
      <div className="web-insight-grid">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            className="insight-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="card-icon">{feature.icon}</div>
            <h3 className="card-title">{feature.title}</h3>
            <p className="card-description">{feature.description}</p>
            <div className="card-accent"></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
