/**
 * Presentation-only compatibility types for the project showcase.
 * Your real portfolio records still live in src/lib/data/projects.ts.
 */
export type ProjectImage =
  | string
  | { src: string; alt?: string; caption?: string };

export type ProjectMediaCompatible = {
  name: string;
  project_type?: string;
  project_description?: string;
  timeframe?: string;
  techStack?: string[];
  contributions?: string[];
  images?: ProjectImage[];
  coverImage?: string;
  image?: string;
  github?: string;
  demo?: string;
};

export type NormalizedProjectImage = {
  src: string;
  alt: string;
  caption: string;
};

export function projectTags(project: ProjectMediaCompatible): string[] {
  return (project.project_type ?? '')
    .split('|')
    .map((tag) => tag.trim())
    .filter(Boolean);
}

export function getProjectImages(project: ProjectMediaCompatible): NormalizedProjectImage[] {
  const items = project.images ?? [];
  const normalized = items
    .map((item, index) => {
      const src = typeof item === 'string' ? item : item.src;
      if (!src || !src.trim()) return null;
      return {
        src,
        alt: typeof item === 'string' ? `${project.name} screenshot ${index + 1}` : (item.alt || `${project.name} screenshot ${index + 1}`),
        caption: typeof item === 'string' ? `Screenshot ${index + 1}` : (item.caption || `Screenshot ${index + 1}`)
      };
    })
    .filter((image): image is NormalizedProjectImage => image !== null);

  if (normalized.length > 0) return normalized;

  const fallback = project.coverImage || project.image;
  return fallback
    ? [{ src: fallback, alt: `${project.name} preview`, caption: 'Project preview' }]
    : [];
}

export function getProjectCover(project: ProjectMediaCompatible): NormalizedProjectImage | null {
  const images = getProjectImages(project);
  const preferred = project.coverImage;
  if (preferred) {
    return images.find((image) => image.src === preferred) ?? {
      src: preferred,
      alt: `${project.name} cover image`,
      caption: 'Project preview'
    };
  }
  return images[0] ?? null;
}
