/** Local, build-time portfolio content: no API or database needed. */
export type Project = {
  id?: number;
  name: string;
  project_type: string; // categories, separated by | (e.g. "Mobile Application | Computer Vision")
  project_description: string;
  timeframe?: string;
  techStack?: string[];
  contributions?: string[];
  status?: string;
  coverImage?: string; // e.g. "/projects/eyesign/cover.webp"
  images?: string[];   // e.g. ["/projects/eyesign/lesson.webp"]
  githubUrl?: string;
  demoUrl?: string;
};

export const projects: Project[] = [
  // Add projects here after screenshots and descriptions are ready.
   {
     name: "Snoozzzic",
     project_type: "Python | scikit-learn | FastAPI | SQLite",
     project_description: "AI powered Application that determines a song's sleep inducive properties while recommending similar songs that are also sleep-inducing. Built with Python, scikit-learn, FastAPI, and SQLite.",
     coverImage: "src/lib/assets/Snoozzzic.png",
     images: ["src/lib/assets/Snoozzzic.png", "src/lib/assets/Snoozzzic-2.png", "src/lib/assets/Snoozzzic-3.png", "src/lib/assets/Snoozzzic-4.png"],
     //githubUrl: "https://github.com/your-username/my-project",
     contributions: [
      'Research Capstone Leadership: Led the research capstone team in developing Snooziccc, an AI-powered music recommendation system designed to support sleep improvement, overseeing research direction, technical planning, and project development.',
      'Machine Learning Development:Played a major role in developing the machine learning components, applying spectral audio analysis and deep learning techniques to extract relevant audio features and classify music.',
      "Recommendation System Development: Contributed significantly to designing and implementing the recommendation pipeline, utilizing extracted audio features to generate personalized playlists tailored to users' sleep-related preferences."
     ]
   },

   {
    name: 'EyeSign: Filipino Sign Language Learning Application',
    project_type: 'Mobile Application | Machine Learning | Computer Vision',
    project_description:
      'A mobile application that uses machine learning and computer vision to help users learn static and dynamic Filipino Sign Language gestures through an engaging, Duolingo-like learning experience.',
    timeframe: 'December 2025 – March 2026',
    techStack: ['React Native', 'FastAPI', 'TensorFlow', 'Firebase'],
    contributions: [
      'Led development of the Filipino Sign Language learning application using machine learning.',
      'Managed Agile planning, sprint coordination, and stakeholder communication.',
      'Contributed to application development and gesture recognition integration.'
    ],
    // After you upload real screenshots, add coverImage and images below.
    // Example: coverImage: '/projects/eyesign/cover.webp',
    images: ["src/lib/assets/Eyesign.jpg", "src/lib/assets/Eyesign-2.png"],
    // Add githubUrl / demoUrl only if you have actual links to share.
  },

  {
    name: 'Cloud-Based Logistics Management System',
    project_type: 'Full-Stack Web Application | Logistics Management',
    // Draft copy: the shipment and delivery workflow details are inferred from the title.
    // Confirm these features before publishing the description as a factual case study.
    project_description:
      'A full-stack web application designed to centralize logistics workflows, including shipment information and delivery coordination, in a unified interface. Built with Next.js, Node.js, and PostgreSQL, the system connects web interfaces to RESTful APIs and uses Dockerized services to support a modular, deployment-ready architecture.',
    timeframe: 'April 2026 – July 2026',
    techStack: ['Next.js', 'Node.js', 'PostgreSQL', 'REST API', 'Git', 'Docker'],
    contributions: [
      'Developed a full-stack logistics web application using a modern software engineering workflow.',
      'Built RESTful APIs and containerized services using Docker and Docker Compose.',
      'Applied Git-based version control and modular design practices to support deployment readiness.'
    ],

    images: ["src/lib/assets/Screenshot(209).png", "src/lib/assets/Screenshot(210).png"],
    // Add coverImage / images only after you save your real screenshots.
    // Add githubUrl / demoUrl only if you have real links to share.
  }
];
