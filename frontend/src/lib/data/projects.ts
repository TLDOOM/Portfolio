
/** Local, build-time portfolio content: no API or database needed. */

// Import project assets through Vite so paths are resolved correctly
// during both development and production builds.

// Snoozzzic
import snoozzzic1 from '$lib/assets/Snoozzzic.png';
import snoozzzic2 from '$lib/assets/Snoozzzic-2.png';
import snoozzzic3 from '$lib/assets/Snoozzzic-3.png';
import snoozzzic4 from '$lib/assets/Snoozzzic-4.png';

// EyeSign
import eyeSign1 from '$lib/assets/Eyesign.jpg';
import eyeSign2 from '$lib/assets/Eyesign-2.png';

// Logistics Management System
import logistics1 from '$lib/assets/Screenshot(209).png';
import logistics2 from '$lib/assets/Screenshot(210).png';

export type Project = {
  id?: number;
  name: string;
  project_type: string;
  project_description: string;
  timeframe?: string;
  techStack?: string[];
  contributions?: string[];
  status?: string;
  coverImage?: string;
  images?: string[];
  githubUrl?: string;
  demoUrl?: string;
};

export const projects: Project[] = [
  {
    name: "Snoozzzic",
    project_type: "Python | scikit-learn | FastAPI | SQLite",
    project_description:
      "AI powered Application that determines a song's sleep inducive properties while recommending similar songs that are also sleep-inducing. Built with Python, scikit-learn, FastAPI, and SQLite.",

    coverImage: snoozzzic1,

    images: [
      snoozzzic1,
      snoozzzic2,
      snoozzzic3,
      snoozzzic4
    ],

    // githubUrl: "https://github.com/your-username/my-project",

    contributions: [
      'Research Capstone Leadership: Led the research capstone team in developing Snooziccc, an AI-powered music recommendation system designed to support sleep improvement, overseeing research direction, technical planning, and project development.',

      'Machine Learning Development: Played a major role in developing the machine learning components, applying spectral audio analysis and deep learning techniques to extract relevant audio features and classify music.',

      "Recommendation System Development: Contributed significantly to designing and implementing the recommendation pipeline, utilizing extracted audio features to generate personalized playlists tailored to users' sleep-related preferences."
    ]
  },

  {
    name: 'EyeSign: Filipino Sign Language Learning Application',
    project_type: 'Mobile Application | Machine Learning | Computer Vision',

    project_description:
      'A mobile application that uses machine learning and computer vision to help users learn static and dynamic Filipino Sign Language gestures through an engaging, Duolingo-like learning experience.',

    timeframe: 'December 2025 – March 2026',

    techStack: [
      'React Native',
      'FastAPI',
      'TensorFlow',
      'Firebase'
    ],

    contributions: [
      'Led development of the Filipino Sign Language learning application using machine learning.',

      'Managed Agile planning, sprint coordination, and stakeholder communication.',

      'Contributed to application development and gesture recognition integration.'
    ],

    coverImage: eyeSign1,

    images: [
      eyeSign1,
      eyeSign2
    ],

    // Add githubUrl / demoUrl only if you have actual links to share.
  },

  {
    name: 'Cloud-Based Logistics Management System',
    project_type: 'Full-Stack Web Application | Logistics Management',

    // Draft copy: confirm shipment and delivery workflow details
    // before publishing as a factual case study.
    project_description:
      'A full-stack web application designed to centralize logistics workflows, including shipment information and delivery coordination, in a unified interface. Built with Next.js, Node.js, and PostgreSQL, the system connects web interfaces to RESTful APIs and uses Dockerized services to support a modular, deployment-ready architecture.',

    timeframe: 'April 2026 – July 2026',

    techStack: [
      'Next.js',
      'Node.js',
      'PostgreSQL',
      'REST API',
      'Git',
      'Docker'
    ],

    contributions: [
      'Developed a full-stack logistics web application using a modern software engineering workflow.',

      'Built RESTful APIs and containerized services using Docker and Docker Compose.',

      'Applied Git-based version control and modular design practices to support deployment readiness.'
    ],

    coverImage: logistics1,

    images: [
      logistics1,
      logistics2
    ],

    // Add githubUrl / demoUrl only if you have real links to share.
  }
];
