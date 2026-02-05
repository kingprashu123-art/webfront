import { useEffect } from 'react';

/**
 * CAREER SUPPORT PAGE - Full Six-Section Layout
 * 
 * Displays comprehensive career support program overview
 * following the Figma design sequence exactly.
 */

export default function CareerSupport() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="career-support-page">
      {/* SECTION 1: Hero Introduction */}
      <section className="career-section career-section-1">
        <div className="content-block">
          <h1>Career Support Built for Real-World Success</h1>
          <p>
            Experience a complete career preparation ecosystem designed for measurable improvement. From personalized mentorship and structured interview practice to skill assessment and continuous feedback—become truly interview-ready with Hyntrixx's comprehensive career support framework.
          </p>
        </div>
      </section>

      {/* SECTION 2: Career Prep Sessions (Phase 1) */}
      <section className="career-section career-section-2">
        <div className="content-block">
          <div className="phase-badge">Phase 1: Foundation</div>
          <h2>Career Prep Sessions</h2>
          <p>
            Build a solid foundation for your career journey with personalized guidance, strategic planning and expert mentorship designed to align your goals with industry requirements.
          </p>
          
          <div className="key-outcomes">
            <h3>Key Outcomes</h3>
            <ul>
              <li>Clear understanding of career goals and market positioning</li>
              <li>Actionable roadmap with 3-month, 6-month, and 1-year milestones</li>
              <li>Identified skill gaps with targeted improvement strategies</li>
              <li>Industry-aligned resume and professional profile optimization</li>
            </ul>
          </div>

          <div className="outcomes-grid">
            <div className="outcome-item">
              <div className="outcome-icon">📋</div>
              <h4>Personalized Career Roadmap</h4>
              <p>Custom-built career trajectory based on your strengths, interests, and market demands</p>
            </div>
            <div className="outcome-item">
              <div className="outcome-icon">📊</div>
              <h4>Skill Gap Analysis</h4>
              <p>Comprehensive assessment aligning your current skills with target industry roles</p>
            </div>
            <div className="outcome-item">
              <div className="outcome-icon">🎯</div>
              <h4>Domain Selection Guidance</h4>
              <p>Data-driven recommendations for choosing the right career path and specialization</p>
            </div>
            <div className="outcome-item">
              <div className="outcome-icon">👥</div>
              <h4>Mentorship Sessions</h4>
              <p>One-on-one and group sessions with industry professionals and career experts</p>
            </div>
            <div className="outcome-item">
              <div className="outcome-icon">📚</div>
              <h4>Long-term Growth Planning</h4>
              <p>Strategic planning for sustainable career growth and professional development</p>
            </div>
            <div className="outcome-item">
              <div className="outcome-icon">📈</div>
              <h4>Progress Tracking</h4>
              <p>Continuous monitoring with detailed reports and milestone achievements</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Interview Prep Sessions (Phase 2) */}
      <section className="career-section career-section-3">
        <div className="content-block">
          <div className="phase-badge">Phase 2: Preparation</div>
          <h2>Interview Prep Sessions</h2>
          <p>
            Comprehensive interview preparation covering technical depth, behavioral excellence, and communication mastery—all tailored to your target roles and industries.
          </p>

          <div className="interview-modules">
            <div className="module-item">
              <div className="module-badge">01</div>
              <h3>Technical Interview Mastery</h3>
              <p>Deep-dive into DSA, system design, and domain-specific technical concepts</p>
              <div className="module-tags">
                <span>Data Structures & Algorithms</span>
                <span>System Design Fundamentals</span>
                <span>Code Optimization</span>
                <span>Problem-solving Patterns</span>
              </div>
            </div>
            <div className="module-item">
              <div className="module-badge">02</div>
              <h3>HR & Behavioral Excellence</h3>
              <p>Master the art of storytelling and behavioral response frameworks</p>
              <div className="module-tags">
                <span>STAR Method Training</span>
                <span>Situational Judgment</span>
                <span>Cultural Fit Assessment</span>
                <span>Salary Negotiation</span>
              </div>
            </div>
            <div className="module-item">
              <div className="module-badge">03</div>
              <h3>Communication & Confidence</h3>
              <p>Build executive presence and articulate technical concepts clearly</p>
              <div className="module-tags">
                <span>Body Language Coaching</span>
                <span>Voice Modulation</span>
                <span>Active Listening</span>
                <span>Handling Pressure</span>
              </div>
            </div>
            <div className="module-item">
              <div className="module-badge">04</div>
              <h3>Resume & Personal Branding</h3>
              <p>Craft compelling narratives that showcase your unique value proposition</p>
              <div className="module-tags">
                <span>ATS-Optimized Resumes</span>
                <span>LinkedIn Optimization</span>
                <span>Portfolio Development</span>
                <span>Achievement Storytelling</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Aptitude Training (Phase 4) */}
      <section className="career-section career-section-4">
        <div className="content-block">
          <div className="phase-badge">Phase 4: Assessment & Improvement</div>
          <h2>Aptitude Training & Online Assessment</h2>
          <p>
            Master aptitude tests through structured training, practice, and company-specific test simulations with comprehensive performance analytics and personalized improvement plans.
          </p>

          <div className="aptitude-modules">
            <div className="apt-module">
              <div className="apt-icon">⚡</div>
              <h3>Quantitative Aptitude</h3>
              <p className="apt-level">Beginner to Advanced</p>
              <div className="apt-topics">
                <span>Number Systems</span>
                <span>Algebra & Equations</span>
                <span>Geometry</span>
                <span>Data Interpretation</span>
              </div>
            </div>
            <div className="apt-module">
              <div className="apt-icon">⚡</div>
              <h3>Logical Reasoning</h3>
              <p className="apt-level">Progressive Difficulty</p>
              <div className="apt-topics">
                <span>Patterns</span>
                <span>Puzzles</span>
                <span>Seating Arrangements</span>
                <span>Blood Relations</span>
              </div>
            </div>
            <div className="apt-module">
              <div className="apt-icon">⚡</div>
              <h3>Verbal Ability</h3>
              <p className="apt-level">Adaptive Learning</p>
              <div className="apt-topics">
                <span>Reading Comprehension</span>
                <span>Grammar</span>
                <span>Vocabulary</span>
                <span>Sentence Correction</span>
              </div>
            </div>
          </div>

          <div className="assessment-features">
            <h3>Smart Assessment Features</h3>
            <ul>
              <li>Adaptive difficulty based on performance</li>
              <li>Real-time explanations for every question</li>
              <li>Detailed analytics and weak area identification</li>
              <li>Time management strategies and shortcuts</li>
              <li>Regular mock tests with leaderboards</li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 5: Mock Interview Sessions (Phase 3) */}
      <section className="career-section career-section-5">
        <div className="content-block">
          <div className="phase-badge">Phase 3: Practice</div>
          <h2>Mock Interview Sessions</h2>
          <p>
            Experience real interview conditions with structured mock sessions, detailed feedback, and performance analytics that drive continuous improvement.
          </p>

          <div className="mock-methods">
            <div className="method-item">
              <div className="method-icon">📹</div>
              <h3>Live Video Mocks</h3>
              <p>Real-time interview simulations with industry professionals</p>
              <div className="method-tags">
                <span>Live Feedback</span>
                <span>Body language analysis</span>
                <span>Pressure handling</span>
              </div>
            </div>
            <div className="method-item">
              <div className="method-icon">👥</div>
              <h3>Panel Interviews</h3>
              <p>Practice with multiple interviewers simultaneously</p>
              <div className="method-tags">
                <span>Group dynamics</span>
                <span>Multi-perspective feedback</span>
                <span>Real scenarios</span>
              </div>
            </div>
            <div className="method-item">
              <div className="method-icon">🎬</div>
              <h3>Recorded Sessions</h3>
              <p>Self-paced practice with AI-powered analysis</p>
              <div className="method-tags">
                <span>Video playback</span>
                <span>Speech analysis</span>
                <span>Improvement tracking</span>
              </div>
            </div>
          </div>

          <div className="mock-process">
            <h3>Mock Interview Process</h3>
            <div className="process-steps">
              <div className="process-step">
                <div className="step-number">1</div>
                <h4>Schedule</h4>
                <p>Book your slot with preferred interviewer</p>
              </div>
              <div className="process-step">
                <div className="step-number">2</div>
                <h4>Prepare</h4>
                <p>Review focus areas and sample questions</p>
              </div>
              <div className="process-step">
                <div className="step-number">3</div>
                <h4>Interview</h4>
                <p>45-60 min realistic interview simulation</p>
              </div>
              <div className="process-step">
                <div className="step-number">4</div>
                <h4>Feedback</h4>
                <p>Detailed report with scores and action items</p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* SECTION 6: How It Works Process */}
      <section className="career-section career-section-6">
        <div className="process-header">
          <div className="process-badge">Our Process</div>
          <h2>How Hyntrixx Career Support Works</h2>
          <div className="process-underline"></div>
        </div>

        <div className="process-cards">
          <div className="process-card">
            <div className="card-icon">📋</div>
            <h3>Assess Your Current Skills</h3>
            <p>Comprehensive evaluation of your technical abilities, soft skills, and career readiness through structured assessments and one-on-one consultations.</p>
          </div>
          <div className="process-card">
            <div className="card-icon">👥</div>
            <h3>Prepare with Expert-Led Sessions</h3>
            <p>Personalized training modules covering technical interviews, HR interactions, aptitude tests, and communication skills with industry mentors.</p>
          </div>
          <div className="process-card">
            <div className="card-icon">🎯</div>
            <h3>Practice Through Tests & Mock Interviews</h3>
            <p>Real-world simulation of interviews and assessments with detailed feedback, performance analytics, and targeted improvement strategies.</p>
          </div>
          <div className="process-card">
            <div className="card-icon">📈</div>
            <h3>Track Progress & Career Readiness</h3>
            <p>Continuous monitoring of skill development with visual dashboards, milestone tracking, and personalized recommendations for sustained growth.</p>
          </div>
        </div>
      </section>
    </main>
  );
}


