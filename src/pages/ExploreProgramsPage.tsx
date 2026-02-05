import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ImagePlaceholder } from '../utils/imagePlaceholder';

/**
 * EXPLORE PROGRAMS PAGE
 * 
 * Browse by domain with real-time course filtering
 * Features:
 * - Fixed left sidebar with domain browsing
 * - Course grid filtered by domain and search
 * - Real-time course count updates
 * - Responsive layout with premium styling
 */

interface Course {
  id: string;
  title: string;
  instructor: string;
  rating: number;
  level: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  duration: number; // weeks
  enrollments: number;
  price: number;
  domain: string;
}

type Domain = 'Artificial Intelligence and Machine Learning' | 'Data Science' | 'Full Stack Web Development' | 'Data Analytics' | 'Business Analytics';

const DOMAINS: { name: Domain; count: number }[] = [
  { name: 'Artificial Intelligence and Machine Learning', count: 1 },
  { name: 'Data Science', count: 1 },
  { name: 'Full Stack Web Development', count: 1 },
  { name: 'Data Analytics', count: 1 },
  { name: 'Business Analytics', count: 1 },
];

const MOCK_COURSES: Course[] = [
  {
    id: '1',
    title: 'Business Analytics Essentials',
    instructor: 'Prof. James Miller',
    rating: 4.8,
    level: 'INTERMEDIATE',
    duration: 7,
    enrollments: 2890,
    price: 349,
    domain: 'Business Analytics',
  },
  {
    id: '2',
    title: 'Advanced Machine Learning',
    instructor: 'Dr. Sarah Chen',
    rating: 4.9,
    level: 'ADVANCED',
    duration: 10,
    enrollments: 1542,
    price: 499,
    domain: 'Artificial Intelligence and Machine Learning',
  },
  {
    id: '3',
    title: 'Data Science Fundamentals',
    instructor: 'Prof. Michael Kumar',
    rating: 4.7,
    level: 'BEGINNER',
    duration: 8,
    enrollments: 3214,
    price: 299,
    domain: 'Data Science',
  },
  {
    id: '4',
    title: 'Full Stack Web Development Bootcamp',
    instructor: 'Alex Rodriguez',
    rating: 4.9,
    level: 'INTERMEDIATE',
    duration: 12,
    enrollments: 5420,
    price: 449,
    domain: 'Full Stack Web Development',
  },
  {
    id: '5',
    title: 'Data Analytics with Python',
    instructor: 'Emma Watson',
    rating: 4.6,
    level: 'BEGINNER',
    duration: 6,
    enrollments: 2145,
    price: 249,
    domain: 'Data Analytics',
  },
];

export default function ExploreProgramsPage() {
  const [activeDomain, setActiveDomain] = useState<Domain>('Business Analytics');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter courses by active domain and search query
  const filteredCourses = useMemo(() => {
    return MOCK_COURSES.filter((course) => {
      const matchesDomain = course.domain === activeDomain;
      const matchesSearch =
        searchQuery === '' ||
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesDomain && matchesSearch;
    });
  }, [activeDomain, searchQuery]);

  // Get course count for each domain (for badges)
  const getCoursesInDomain = (domain: Domain) => {
    return MOCK_COURSES.filter((c) => c.domain === domain).length;
  };

  return (
    <main className="explore-programs-page flex h-full min-h-screen bg-transparent">
      {/* LEFT SIDEBAR - Browse by Domain */}
      <aside className="fixed left-0 top-0 w-60 h-screen bg-black border-r border-gray-800 overflow-y-auto pt-24 flex flex-col">
        <div className="px-6 py-4">
          <h3 className="text-sm font-semibold tracking-wider text-gray-400 uppercase mb-6">
            Browse by Domain
          </h3>

          <nav className="space-y-2">
            {DOMAINS.map((domain) => (
              <motion.button
                key={domain.name}
                onClick={() => setActiveDomain(domain.name)}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex items-center justify-between group ${
                  activeDomain === domain.name
                    ? 'bg-yellow-400 text-black font-semibold'
                    : 'text-gray-300 hover:text-white'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="text-sm">{domain.name}</span>
                <span
                  className={`text-xs font-bold px-2 py-1 rounded ${
                    activeDomain === domain.name
                      ? 'bg-black/20 text-black'
                      : 'bg-gray-700 text-gray-300'
                  }`}
                >
                  {getCoursesInDomain(domain.name)}
                </span>
              </motion.button>
            ))}
          </nav>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="flex-1 ml-60">
        <div className="w-full bg-transparent">
          {/* HEADER SECTION */}
          <section className="border-b border-gray-800 bg-black/40 backdrop-blur-sm sticky top-20 z-40">
            <div className="max-w-6xl mx-auto px-8 py-8">
              {/* Domain Title & Subtitle */}
              <div className="mb-6">
                <h1 className="text-4xl font-serif font-bold text-white mb-2">
                  {activeDomain}
                </h1>
                <p className="text-gray-400">
                  {filteredCourses.length} course{filteredCourses.length !== 1 ? 's' : ''} available in this domain
                </p>
              </div>

              {/* Search Bar */}
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Search courses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 px-5 py-3 rounded-xl bg-gray-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition-all duration-200"
                />
                <motion.button
                  className="px-6 py-3 bg-yellow-400 text-black font-semibold rounded-xl hover:bg-yellow-300 transition-colors duration-200 flex items-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Search
                </motion.button>
              </div>
            </div>
          </section>

          {/* COURSE GRID */}
          <section className="max-w-6xl mx-auto px-8 py-12">
            {filteredCourses.length > 0 ? (
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {filteredCourses.map((course, idx) => (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1, duration: 0.3 }}
                  >
                    <motion.div
                      className="course-card relative rounded-2xl overflow-hidden bg-white border border-gray-200 h-full flex flex-col"
                      whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(255,212,0,0.2)' }}
                      transition={{ type: 'spring', stiffness: 420, damping: 38 }}
                    >
                      {/* Image Container */}
                      <div className="w-full h-48 bg-gray-100 overflow-hidden relative">
                        <motion.div
                          whileHover={{ scale: 1.08 }}
                          transition={{ duration: 0.3 }}
                          className="w-full h-full"
                        >
                          <ImagePlaceholder
                            alt={course.title}
                            aspectRatio="16:9"
                            containerClassName="rounded-none w-full h-full object-cover"
                          />
                        </motion.div>
                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20" />
                      </div>

                      {/* Card Content */}
                      <div className="flex-1 p-6 flex flex-col justify-between">
                        {/* Difficulty Badge */}
                        <div className="mb-4">
                          <span className="inline-block px-3 py-1 bg-black text-white text-xs font-bold tracking-wide rounded">
                            {course.level}
                          </span>
                        </div>

                        {/* Course Title */}
                        <div className="mb-3 flex-1">
                          <h3 className="text-lg font-serif font-bold text-black mb-3 leading-tight">
                            {course.title}
                          </h3>
                          <p className="text-sm text-gray-600 mb-4">
                            By {course.instructor}
                          </p>
                        </div>

                        {/* Course Meta */}
                        <div className="space-y-2 mb-4 text-sm text-gray-600">
                          <div className="flex items-center justify-between">
                            <span className="flex items-center gap-1">
                              <span className="text-yellow-400 font-bold">★ {course.rating}</span>
                            </span>
                            <span>{course.duration} weeks</span>
                          </div>
                          <div className="text-xs text-gray-500">
                            {course.enrollments.toLocaleString()} students enrolled
                          </div>
                        </div>

                        {/* Price & CTA */}
                        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                          <span className="text-2xl font-serif font-bold text-black">
                            ${course.price}
                          </span>
                          <motion.button
                            className="px-5 py-2 bg-yellow-400 text-black font-semibold text-sm rounded-lg hover:bg-yellow-300 transition-colors duration-200"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            ENROLL NOW
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                className="text-center py-16"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <p className="text-xl text-gray-400 mb-4">
                  No courses found matching your search.
                </p>
                <motion.button
                  onClick={() => setSearchQuery('')}
                  className="text-yellow-400 font-semibold hover:text-yellow-300 transition-colors"
                  whileHover={{ scale: 1.05 }}
                >
                  Clear search →
                </motion.button>
              </motion.div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
