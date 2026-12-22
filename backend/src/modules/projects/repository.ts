import { Prisma } from '@prisma/client';
import { prisma } from '../../config/prisma';
import type { ProjectQuery } from './validation';

export const findAllProjects = async (
  query: ProjectQuery,
  adminMode = false,
) => {
  const { page, limit, sortBy, sortOrder, featured, published, category, search } = query;
  const skip = (page - 1) * limit;

  const where: Prisma.ProjectWhereInput = {};

  if (!adminMode) {
    where.published = true;
  }

  if (featured !== undefined) {
    where.featured = featured;
  }

  if (category) {
    where.category = category;
  }

  if (search) {
    where.OR = [
      { title: { contains: search, mode: 'insensitive' } },
      { shortDescription: { contains: search, mode: 'insensitive' } },
    ];
  }

  const [projects, total] = await Promise.all([
    prisma.project.findMany({
      where,
      skip,
      take: limit,
      orderBy: { [sortBy]: sortOrder },
      include: {
        images: { orderBy: { displayOrder: 'asc' } },
        technologies: { include: { technology: true } },
      },
    }),
    prisma.project.count({ where }),
  ]);

  return { projects, total, page, limit };
};

export const findProjectById = (id: string) => {
  return prisma.project.findUnique({
    where: { id },
    include: {
      images: { orderBy: { displayOrder: 'asc' } },
      technologies: { include: { technology: true } },
    },
  });
};

export const findProjectBySlug = (slug: string) => {
  return prisma.project.findUnique({
    where: { slug },
    include: {
      images: { orderBy: { displayOrder: 'asc' } },
      technologies: { include: { technology: true } },
    },
  });
};

export const createProject = (data: Prisma.ProjectCreateInput) => {
  return prisma.project.create({
    data,
    include: {
      images: { orderBy: { displayOrder: 'asc' } },
      technologies: { include: { technology: true } },
    },
  });
};

export const updateProject = (id: string, data: Prisma.ProjectUpdateInput) => {
  return prisma.project.update({
    where: { id },
    data,
    include: {
      images: { orderBy: { displayOrder: 'asc' } },
      technologies: { include: { technology: true } },
    },
  });
};

export const deleteProject = (id: string) => {
  return prisma.project.delete({
    where: { id },
  });
};

export const findFeaturedProjects = () => {
  return prisma.project.findMany({
    where: { published: true, featured: true },
    orderBy: { displayOrder: 'asc' },
    include: {
      images: { orderBy: { displayOrder: 'asc' } },
      technologies: { include: { technology: true } },
    },
  });
};
