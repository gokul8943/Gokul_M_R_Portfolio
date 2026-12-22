import { Prisma } from '@prisma/client';
import { prisma } from '../../config/prisma';
import type { ExperienceQuery } from './validation';

export const findAllExperience = async (
  query: ExperienceQuery,
  adminMode = false,
) => {
  const { page, limit, sortBy, sortOrder, isVisible, search } = query;
  const skip = (page - 1) * limit;

  const where: Prisma.ExperienceWhereInput = {};

  if (!adminMode) {
    where.isVisible = true;
  }

  if (isVisible !== undefined) {
    where.isVisible = isVisible;
  }

  if (search) {
    where.OR = [
      { company: { contains: search, mode: 'insensitive' } },
      { role: { contains: search, mode: 'insensitive' } },
    ];
  }

  const [experience, total] = await Promise.all([
    prisma.experience.findMany({
      where,
      skip,
      take: limit,
      orderBy: { [sortBy]: sortOrder },
      include: {
        technologies: { include: { technology: true } },
      },
    }),
    prisma.experience.count({ where }),
  ]);

  return { experience, total, page, limit };
};

export const findExperienceById = (id: string) => {
  return prisma.experience.findUnique({
    where: { id },
    include: {
      technologies: { include: { technology: true } },
    },
  });
};

export const createExperience = (data: Prisma.ExperienceCreateInput) => {
  return prisma.experience.create({
    data,
    include: {
      technologies: { include: { technology: true } },
    },
  });
};

export const updateExperience = (id: string, data: Prisma.ExperienceUpdateInput) => {
  return prisma.experience.update({
    where: { id },
    data,
    include: {
      technologies: { include: { technology: true } },
    },
  });
};

export const deleteExperience = (id: string) => {
  return prisma.experience.delete({
    where: { id },
  });
};
