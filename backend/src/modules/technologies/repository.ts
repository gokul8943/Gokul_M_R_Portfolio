import { Prisma } from '@prisma/client';
import { prisma } from '../../config/prisma';
import type { TechnologyQuery } from './validation';

export const findAllTechnologies = async (
  query: TechnologyQuery,
  adminMode = false,
) => {
  const { page, limit, sortBy, sortOrder, category, isVisible, search } = query;
  const skip = (page - 1) * limit;

  const where: Prisma.TechnologyWhereInput = {};

  if (!adminMode) {
    where.isVisible = true;
  }

  if (isVisible !== undefined) {
    where.isVisible = isVisible;
  }

  if (category) {
    where.category = category;
  }

  if (search) {
    where.name = { contains: search, mode: 'insensitive' };
  }

  const [technologies, total] = await Promise.all([
    prisma.technology.findMany({
      where,
      skip,
      take: limit,
      orderBy: { [sortBy]: sortOrder },
    }),
    prisma.technology.count({ where }),
  ]);

  return { technologies, total, page, limit };
};

export const findTechnologyById = (id: string) => {
  return prisma.technology.findUnique({
    where: { id },
    include: {
      projects: { include: { project: true } },
      experiences: { include: { experience: true } },
    },
  });
};

export const createTechnology = (data: Prisma.TechnologyCreateInput) => {
  return prisma.technology.create({
    data,
  });
};

export const updateTechnology = (id: string, data: Prisma.TechnologyUpdateInput) => {
  return prisma.technology.update({
    where: { id },
    data,
  });
};

export const deleteTechnology = (id: string) => {
  return prisma.technology.delete({
    where: { id },
  });
};
