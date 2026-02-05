export interface ResourceItem {
  id: number;
  title: string;
  description: string;
  image: string;
}

export const careerSupportResources: ResourceItem[] = [
  {
    id: 1,
    title: "1:1 Mentorship",
    description:
      "Personalized guidance from mentors to help you grow in your career.",
    image: "/assets/hero/mentor-session.svg",
  },
  {
    id: 2,
    title: "Resume & Interview Prep",
    description:
      "Build job-ready resumes and prepare for real interview scenarios.",
    image: "/assets/programs/resume-workshop.svg",
  },
  {
    id: 3,
    title: "Placement Assistance",
    description:
      "Career opportunities powered by our hiring partner network.",
    image: "/assets/testimonials/career-growth.svg",
  },
];

export const studentProgramImages: ResourceItem[] = [
  {
    id: 1,
    title: "Full-Stack Web Development",
    description: "Master React, TypeScript, Node.js, and databases.",
    image: "/assets/programs/resume-workshop.svg",
  },
  {
    id: 2,
    title: "UI/UX Design Essentials",
    description: "Learn design thinking, Figma, and user research.",
    image: "/assets/programs/resume-workshop.svg",
  },
  {
    id: 3,
    title: "Mobile App Development",
    description: "Build iOS and Android apps with React Native.",
    image: "/assets/programs/resume-workshop.svg",
  },
  {
    id: 4,
    title: "Data Science Fundamentals",
    description: "Python, ML, and real-world data analysis.",
    image: "/assets/programs/resume-workshop.svg",
  },
];

export const kidsProgramImages: ResourceItem[] = [
  {
    id: 1,
    title: "Introduction to Coding",
    description: "Learn coding basics with fun, interactive games.",
    image: "/assets/programs/resume-workshop.svg",
  },
  {
    id: 2,
    title: "Creative Game Design",
    description: "Design and build your own 2D games.",
    image: "/assets/programs/resume-workshop.svg",
  },
  {
    id: 3,
    title: "Web Design for Kids",
    description: "Create colorful websites with HTML and CSS.",
    image: "/assets/programs/resume-workshop.svg",
  },
  {
    id: 4,
    title: "AI & Machine Learning 101",
    description: "Explore AI concepts through hands-on projects.",
    image: "/assets/programs/resume-workshop.svg",
  },
];

export const featureIcons = {
  expertInstructors: "/assets/features/feature-placeholder.svg",
  handsOnProjects: "/assets/features/feature-placeholder.svg",
  careerSupport: "/assets/features/feature-placeholder.svg",
  lifetimeAccess: "/assets/features/feature-placeholder.svg",
};
