import fs from "node:fs";
import path from "node:path";
import type { Project, ResolvedProject } from "@/data/projects";
import type {
  ResolvedWorkExperience,
  WorkExperience,
} from "@/data/experience";

export function publicAssetExists(publicSrc: string): boolean {
  if (!publicSrc || !publicSrc.startsWith("/")) {
    return false;
  }
  const fullPath = path.join(process.cwd(), "public", publicSrc);
  try {
    return fs.existsSync(fullPath) && fs.statSync(fullPath).isFile();
  } catch {
    return false;
  }
}

export function resolveProjectAssets(project: Project): ResolvedProject {
  return {
    ...project,
    logoExists: publicAssetExists(project.logo),
    screenshots: project.screenshots.map((shot) => ({
      ...shot,
      exists: publicAssetExists(shot.src),
    })),
  };
}

export function resolveExperienceAssets(
  experience: WorkExperience
): ResolvedWorkExperience {
  const logoExists = experience.logo
    ? publicAssetExists(experience.logo)
    : false;

  if (!experience.publishedProjects) {
    return {
      ...experience,
      logoExists,
      publishedProjects: undefined,
    };
  }
  return {
    ...experience,
    logoExists,
    publishedProjects: experience.publishedProjects.map((item) => ({
      ...item,
      imageExists: publicAssetExists(item.image),
    })),
  };
}
