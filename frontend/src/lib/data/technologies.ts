import fastapiLogo from '$lib/assets/FastAPI.svg';
import dockerLogo from '$lib/assets/docker.svg';
import svelteLogo from '$lib/assets/SvelteLogo.png';
import sqliteLogo from '$lib/assets/sqlite-icon.svg';
import csharpLogo from '$lib/assets/Logo_C_sharp.svg';
import htmlLogo from '$lib/assets/html5.png';
import threlteLogo from '$lib/assets/threlte.png';
import gsapLogo from '$lib/assets/gsap.png';
import tailwindLogo from '$lib/assets/tailwindcss.png';
import threejsLogo from '$lib/assets/threejs.png';
import typescriptLogo from '$lib/assets/typescript.png';
import javascriptLogo from '$lib/assets/javascript.png';
import pythonLogo from '$lib/assets/python.png';
import awsLogo from '$lib/assets/aws.png';
import scikitLearnLogo from '$lib/assets/scikit-learn.png';
export type Tech = {
  id: number;
  name: string;
  icon?: string;
  description: string;
};

// Add images to src/lib/assets and assign `icon` once you upload them.
// Descriptions should be tailored further to your actual project experience.
export const techStack: Tech[] = [
  { id: 1, name: 'SvelteKit', icon: svelteLogo, description: 'The framework powering this portfolio, built with Svelte, TypeScript, and Vite.' },
  { id: 2, name: 'TypeScript', icon: typescriptLogo, description: 'Typed JavaScript used to build and maintain interactive user interfaces.' },
  { id: 3, name: 'JavaScript', icon: javascriptLogo, description: 'The programming language behind browser-based interactions and web applications.' },
  { id: 4, name: 'Python', icon: pythonLogo, description: 'A versatile language for scripting, automation, data workflows, and backend projects.' },
  { id: 5, name: 'scikit-learn', icon: scikitLearnLogo, description: 'A Python machine learning library for model training, evaluation, and data analysis.' },
  { id: 6, name: 'AWS', icon: awsLogo, description: 'Cloud services for hosting and operating software infrastructure.' },
  { id: 7, name: 'FastAPI', icon: fastapiLogo, description: 'A Python framework for building type-safe web APIs. Used in backend projects; this portfolio no longer requires an API.' },
  { id: 8, name: 'Docker', icon: dockerLogo, description: 'Containerization for repeatable development and deployment environments.' },
  { id: 9, name: 'SQLite', icon: sqliteLogo, description: 'A lightweight relational database useful for self-contained applications.' },
  { id: 10, name: 'C#', icon: csharpLogo, description: 'A programming language used in .NET applications and game development.' },
  { id: 11, name: 'Three.js', icon: threejsLogo, description: 'A WebGL-based 3D library used for the interactive scene and Silk shader in this site.' },
  { id: 12, name: 'Threlte', icon: threlteLogo, description: 'Svelte components for building Three.js-powered 3D experiences.' },
  { id: 13, name: 'GSAP', icon: gsapLogo, description: 'Animation utilities used for the 3D interactions on this site.' },
  { id: 14, name: 'Tailwind CSS', icon: tailwindLogo, description: 'Utility-first styling used in the portfolio project.' },
  { id: 15, name: 'HTML & CSS', icon: htmlLogo, description: 'Foundational languages for semantic page structure, layout, and visual styling.' },
];
