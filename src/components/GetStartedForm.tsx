import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * GET STARTED FORM / ENROLLMENT
 * 
 * Conversion-focused enrollment form with:
 * - All required fields (Full Name, Email, Phone, Course, Education)
 * - Real-time validation
 * - Smooth animations
 * - Professional styling
 * - Brand-consistent (Yellow, Black, White only)
 */

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  course: string;
  education: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  course?: string;
  education?: string;
}

interface GetStartedFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const COURSES = [
  'Artificial Intelligence and Machine Learning',
  'Data Science',
  'Full Stack Web Development',
  'Data Analytics',
  'Business Analytics',
];

export default function GetStartedForm({ isOpen, onClose }: GetStartedFormProps) {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    course: '',
    education: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Validation functions
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^\d{10,}$/;
    return phoneRegex.test(phone.replace(/\D/g, ''));
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Phone must be at least 10 digits';
    }

    if (!formData.course) {
      newErrors.course = 'Please select a course';
    }

    if (!formData.education.trim()) {
      newErrors.education = 'Highest education is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handlePhoneInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    setFormData((prev) => ({
      ...prev,
      phone: value,
    }));
    if (errors.phone) {
      setErrors((prev) => ({
        ...prev,
        phone: undefined,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError('');

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // Send data to backend API
      // Map `course` -> `subject` and `education` -> `message` to match backend schema
      const payload = {
        fullName: formData.fullName.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.replace(/\D/g, ""),
        subject: formData.course,
        message: formData.education
      };

      const response = await fetch('http://localhost:5001/api/users/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Enrollment failed');

      setSuccess(true);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        course: '',
        education: '',
      });

      // Auto-close after 3 seconds
      setTimeout(() => {
        onClose();
        setSuccess(false);
      }, 3000);
    } catch (error) {
      setSubmitError((error as any).message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/50 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <motion.div
              className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden get-started-modal"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="relative bg-gradient-to-r from-yellow-400 to-yellow-300 px-6 py-8 border-b-4 border-black">
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 text-black hover:text-black transition-colors text-2xl font-bold"
                  aria-label="Close"
                >
                  ✕
                </button>
                <h2 className="text-2xl font-serif font-bold text-black mb-2">
                  Get Started Today
                </h2>
                <p className="text-sm text-black leading-relaxed">
                  Fill in your details and take the first step towards transforming your career.
                </p>
              </div>

              {/* Form Content */}
              <div className="p-6 max-h-[70vh] overflow-y-auto">
                {success ? (
                  <motion.div
                    className="flex flex-col items-center justify-center py-12 text-center"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mb-4">
                      <span className="text-2xl font-bold text-black">✓</span>
                    </div>
                    <h3 className="text-xl font-serif font-bold text-black mb-2">
                      Enrollment Submitted!
                    </h3>
                    <p className="text-black text-sm leading-relaxed">
                      Thank you for enrolling in Full Stack Web Development. Our academic counselor will contact you within 24 hours to guide you through the next steps.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-sm font-semibold text-black mb-2">
                        Full Name *
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-black text-lg">
                          👤
                        </span>
                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-all ${
                            errors.fullName
                              ? 'border-red-500 focus:border-red-600 focus:ring-1 focus:ring-red-500'
                              : 'border-black focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400'
                          }`}
                        />
                      </div>
                      {errors.fullName && (
                        <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-semibold text-black mb-2">
                        Email Address *
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-black text-lg">
                          ✉️
                        </span>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Enter your email"
                          className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-all ${
                            errors.email
                              ? 'border-red-500 focus:border-red-600 focus:ring-1 focus:ring-red-500'
                              : 'border-black focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400'
                          }`}
                        />
                      </div>
                      {errors.email && (
                        <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-semibold text-black mb-2">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-black text-lg">
                          📱
                        </span>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handlePhoneInput}
                          placeholder="Enter your phone number"
                          className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-all ${
                            errors.phone
                              ? 'border-red-500 focus:border-red-600 focus:ring-1 focus:ring-red-500'
                              : 'border-black focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400'
                          }`}
                        />
                      </div>
                      {errors.phone && (
                        <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                      )}
                    </div>

                    {/* Course Select */}
                    <div>
                      <label className="block text-sm font-semibold text-black mb-2">
                        Select Course *
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-black text-lg pointer-events-none">
                          📚
                        </span>
                        <select
                          name="course"
                          value={formData.course}
                          onChange={handleChange}
                          className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-all appearance-none cursor-pointer ${
                            errors.course
                              ? 'border-red-500 focus:border-red-600 focus:ring-1 focus:ring-red-500'
                              : 'border-black focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400'
                          }`}
                        >
                          <option value="">Choose a course...</option>
                          {COURSES.map((course) => (
                            <option key={course} value={course}>
                              {course}
                            </option>
                          ))}
                        </select>
                        <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-black pointer-events-none">
                          ▼
                        </span>
                      </div>
                      {errors.course && (
                        <p className="text-red-500 text-xs mt-1">{errors.course}</p>
                      )}
                    </div>

                    {/* Education */}
                    <div>
                      <label className="block text-sm font-semibold text-black mb-2">
                        Highest Education *
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-black text-lg">
                          🎓
                        </span>
                        <input
                          type="text"
                          name="education"
                          value={formData.education}
                          onChange={handleChange}
                          placeholder="e.g., B.Tech, BSc, MBA"
                          className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-all ${
                            errors.education
                              ? 'border-red-500 focus:border-red-600 focus:ring-1 focus:ring-red-500'
                              : 'border-black focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400'
                          }`}
                        />
                      </div>
                      {errors.education && (
                        <p className="text-red-500 text-xs mt-1">{errors.education}</p>
                      )}
                    </div>

                    {/* Error Message */}
                    {submitError && (
                      <motion.div
                        className="p-3 bg-red-50 border-2 border-red-500 rounded-lg"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <p className="text-red-700 text-sm font-semibold">{submitError}</p>
                      </motion.div>
                    )}

                    {/* Submit Button */}
                    <motion.button
                      type="submit"
                      disabled={loading}
                      className="w-full mt-6 py-3 bg-yellow-400 text-black font-bold rounded-lg hover:bg-yellow-300 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
                      whileHover={!loading ? { scale: 1.02 } : {}}
                      whileTap={!loading ? { scale: 0.98 } : {}}
                    >
                      {loading ? (
                        <span className="flex items-center justify-center gap-2">
                          <span className="inline-block w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                          Submitting...
                        </span>
                      ) : (
                        'Submit Enrollment'
                      )}
                    </motion.button>
                  </form>
                )}
              </div>

              {/* Footer */}
              {!success && (
                <div className="px-6 py-4 bg-white border-t border-gray-200">
                  <p className="text-xs text-black text-center">
                    By enrolling, you agree to our{' '}
                    <a href="#" className="font-semibold text-yellow-600 hover:text-yellow-700">
                      Terms of Service
                    </a>
                    {' '}and{' '}
                    <a href="#" className="font-semibold text-yellow-600 hover:text-yellow-700">
                      Privacy Policy
                    </a>
                    .
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
