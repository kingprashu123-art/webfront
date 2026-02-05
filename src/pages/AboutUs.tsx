import { motion } from 'framer-motion';

const AnimationConfig = {
  stagger: 0.1,
  fadeIn: { opacity: 0, y: 20 },
  fadeInVisible: { opacity: 1, y: 0 },
};

export default function AboutUs() {
  return (
    <div className="w-full bg-black">
      {/* Hero Section */}
      <motion.section
        className="relative w-full min-h-screen flex items-center justify-center bg-black px-6 py-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-4xl w-full text-center">
          <motion.h1
            className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight"
            initial={AnimationConfig.fadeIn}
            animate={AnimationConfig.fadeInVisible}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            About <span className="text-yellow-400">Hyntrixx</span>
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-yellow-400 mb-8 leading-relaxed"
            initial={AnimationConfig.fadeIn}
            animate={AnimationConfig.fadeInVisible}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Empowering learning through technology.
          </motion.p>
          <motion.div
            className="w-full h-1 bg-yellow-400 max-w-xs mx-auto mb-12 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: '100px' }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
          <motion.p
            className="text-lg text-white mb-12 leading-relaxed max-w-2xl mx-auto"
            initial={AnimationConfig.fadeIn}
            animate={AnimationConfig.fadeInVisible}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Hyntrixx is a next-generation EdTech company focused on building innovative learning platforms, interactive educational experiences, and career-focused digital solutions. We aim to make high-quality education accessible, engaging, and impactful for students, professionals, and institutions.
          </motion.p>
          <motion.button
            className="px-8 py-4 bg-yellow-400 text-black font-bold text-lg rounded-lg hover:bg-yellow-300 transition-all duration-200 shadow-lg hover:shadow-xl"
            initial={AnimationConfig.fadeIn}
            animate={AnimationConfig.fadeInVisible}
            transition={{ duration: 0.6, delay: 0.5 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            Explore Our Courses
          </motion.button>
        </div>
      </motion.section>

      {/* Who We Are Section */}
      <motion.section
        className="w-full py-20 px-6 bg-black border-t-4 border-yellow-400"
        initial={AnimationConfig.fadeIn}
        whileInView={AnimationConfig.fadeInVisible}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="max-w-4xl mx-auto">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            initial={AnimationConfig.fadeIn}
            whileInView={AnimationConfig.fadeInVisible}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            Who We Are
          </motion.h2>
          <div className="h-1 w-24 bg-yellow-400 rounded-full mb-10" />
          <motion.p
            className="text-lg text-white leading-relaxed"
            initial={AnimationConfig.fadeIn}
            whileInView={AnimationConfig.fadeInVisible}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            At Hyntrixx, we are a passionate team of educators, developers, designers, and mentors committed to transforming the way people learn. By combining modern technology with effective teaching methods, we create learning environments that inspire curiosity, creativity, and confidence.
          </motion.p>
        </div>
      </motion.section>

      {/* Mission & Vision Section */}
      <motion.section
        className="w-full py-20 px-6 bg-black"
        initial={AnimationConfig.fadeIn}
        whileInView={AnimationConfig.fadeInVisible}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-white mb-4 text-center"
            initial={AnimationConfig.fadeIn}
            whileInView={AnimationConfig.fadeInVisible}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            Our Mission & Vision
          </motion.h2>
          <div className="h-1 w-24 bg-yellow-400 rounded-full mx-auto mb-10" />

          <div className="grid md:grid-cols-2 gap-8">
            {/* Mission Card */}
            <motion.div
              className="bg-yellow-400 p-8 rounded-xl shadow-md border-l-4 border-black"
              initial={AnimationConfig.fadeIn}
              whileInView={AnimationConfig.fadeInVisible}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
            >
              <h3 className="text-2xl font-bold text-black mb-4">Our Mission</h3>
              <p className="text-base font-bold text-black leading-relaxed">
                To deliver simple, engaging, and scalable digital learning solutions that help learners build real-world skills and achieve career success.
              </p>
            </motion.div>

            {/* Vision Card */}
            <motion.div
              className="bg-yellow-400 p-8 rounded-xl shadow-md border-l-4 border-black"
              initial={AnimationConfig.fadeIn}
              whileInView={AnimationConfig.fadeInVisible}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
            >
              <h3 className="text-2xl font-bold text-black mb-4">Our Vision</h3>
              <p className="text-base font-bold text-black leading-relaxed">
                To become a trusted global EdTech platform empowering millions of learners with accessible, affordable, and high-quality education.
              </p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Core Values Section */}
      <motion.section
        className="w-full py-20 px-6 bg-black"
        initial={AnimationConfig.fadeIn}
        whileInView={AnimationConfig.fadeInVisible}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-white mb-4 text-center"
            initial={AnimationConfig.fadeIn}
            whileInView={AnimationConfig.fadeInVisible}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            What We Offer
          </motion.h2>
          <div className="h-1 w-24 bg-yellow-400 rounded-full mx-auto mb-12" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: '📚',
                title: 'Online Courses',
                description: 'Industry-relevant, structured learning programs.',
              },
              {
                icon: '💼',
                title: 'Skill Development',
                description: 'Hands-on projects and practical training.',
              },
              {
                icon: '🚀',
                title: 'Career Support',
                description: 'Resume building, mentorship, and placement guidance.',
              },
              {
                icon: '👶',
                title: 'Kids Learning',
                description: 'Interactive and fun learning experiences for children.',
              },
            ].map((offer, index) => (
              <motion.div
                key={index}
                className="bg-yellow-400 p-6 rounded-xl text-center border-t-4 border-black"
                initial={AnimationConfig.fadeIn}
                whileInView={AnimationConfig.fadeInVisible}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
              >
                <div className="text-4xl mb-4">{offer.icon}</div>
                <h3 className="text-xl font-bold text-black mb-3">{offer.title}</h3>
                <p className="text-black text-sm leading-relaxed">{offer.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Why Choose Hyntrixx Section */}
      <motion.section
        className="w-full py-20 px-6 bg-yellow-400 border-t-4 border-black"
        initial={AnimationConfig.fadeIn}
        whileInView={AnimationConfig.fadeInVisible}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="max-w-4xl mx-auto">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-black mb-4"
            initial={AnimationConfig.fadeIn}
            whileInView={AnimationConfig.fadeInVisible}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            Why Choose Hyntrixx
          </motion.h2>
          <div className="h-1 w-24 bg-black rounded-full mb-10" />

          <div className="space-y-4">
            {[
              'Expert-designed curriculum',
              'Industry-focused learning approach',
              'Interactive and engaging content',
              'Clean and simple learning interface',
              'Dedicated learner support',
            ].map((item, index) => (
              <motion.div
                key={index}
                className="flex items-center p-4 bg-black rounded-lg shadow-sm hover:shadow-md transition-shadow"
                initial={AnimationConfig.fadeIn}
                whileInView={AnimationConfig.fadeInVisible}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-2 h-2 bg-black rounded-full mr-4 flex-shrink-0" />
                <span className="text-lg text-black">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="w-full py-20 px-6 bg-black"
        initial={AnimationConfig.fadeIn}
        whileInView={AnimationConfig.fadeInVisible}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-white mb-8"
            initial={AnimationConfig.fadeIn}
            whileInView={AnimationConfig.fadeInVisible}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            Start your learning journey with <span className="text-yellow-400">Hyntrixx</span> today.
          </motion.h2>
          <motion.button
            className="px-10 py-4 bg-yellow-400 text-black font-bold text-lg rounded-lg hover:bg-yellow-300 transition-all duration-200 shadow-lg hover:shadow-xl"
            initial={AnimationConfig.fadeIn}
            whileInView={AnimationConfig.fadeInVisible}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            Get Started
          </motion.button>
        </div>
      </motion.section>
    </div>
  );
}
