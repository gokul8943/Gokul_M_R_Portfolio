import { prisma } from '../../config/prisma';
import {
  findAllProjects,
  findProjectById,
  findProjectBySlug,
  createProject,
  updateProject,
  deleteProject,
  findFeaturedProjects,
} from './repository';
import type { CreateProjectInput, UpdateProjectInput } from './validation';

export const getProjects = (query: any, adminMode = false) => {
  return findAllProjects(query, adminMode);
};

export const getFeaturedProjects = () => {
  return findFeaturedProjects();
};

export const getProjectBySlug = (slug: string) => {
  return findProjectBySlug(slug);
};

export const createProjectService = async (input: CreateProjectInput) => {
  const {
    technologyIds,
    thumbnail,
    githubUrl,
    liveDemoUrl,
    ...projectData
  } = input;

  return createProject({
    ...projectData,
    thumbnail: thumbnail || null,
    githubUrl: githubUrl || null,
    liveDemoUrl: liveDemoUrl || null,
    ...(technologyIds && {
      technologies: {
        create: technologyIds.map((technologyId) => ({ technologyId })),
      },
    }),
  });
};

export const updateProjectService = async (id: string, input: UpdateProjectInput) => {
  const { technologyIds, ...projectData } = input;

  // Delete existing technology links if updating
  if (technologyIds !== undefined) {
    await prisma.projectTechnology.deleteMany({
      where: { projectId: id },
    });
    for (const technologyId of technologyIds) {
      await prisma.projectTechnology.create({
        data: { projectId: id, technologyId },
      });
    }
  }

  return updateProject(id, projectData);
};

export const deleteProjectService = (id: string) => {
  return deleteProject(id);
};
