import { prisma } from '../../config/prisma';
import {
  findAllExperience,
  findExperienceById,
  createExperience,
  updateExperience,
  deleteExperience,
} from './repository';
import type { CreateExperienceInput, UpdateExperienceInput } from './validation';

export const getExperience = (query: any, adminMode = false) => {
  return findAllExperience(query, adminMode);
};

export const getExperienceById = (id: string) => {
  return findExperienceById(id);
};

export const createExperienceService = async (input: CreateExperienceInput) => {
  const { technologyIds, responsibilities, achievements, ...experienceData } = input;

  return createExperience({
    ...experienceData,
    ...(responsibilities !== undefined && { responsibilities }),
    ...(achievements !== undefined && { achievements }),
    ...(technologyIds && {
      technologies: {
        create: technologyIds.map((technologyId) => ({ technologyId })),
      },
    }),
  });
};

export const updateExperienceService = async (
  id: string,
  input: UpdateExperienceInput,
) => {
  const { technologyIds, responsibilities, achievements, ...experienceData } = input;

  if (technologyIds !== undefined) {
    await prisma.experienceTechnology.deleteMany({
      where: { experienceId: id },
    });
    for (const technologyId of technologyIds) {
      await prisma.experienceTechnology.create({
        data: { experienceId: id, technologyId },
      });
    }
  }

  return updateExperience(id, experienceData);
};

export const deleteExperienceService = (id: string) => {
  return deleteExperience(id);
};
