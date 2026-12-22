"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findFeaturedProjects = exports.deleteProject = exports.updateProject = exports.createProject = exports.findProjectBySlug = exports.findProjectById = exports.findAllProjects = void 0;
const prisma_1 = require("../../config/prisma");
const findAllProjects = async (query, adminMode = false) => {
    const { page, limit, sortBy, sortOrder, featured, published, category, search } = query;
    const skip = (page - 1) * limit;
    const where = {};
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
        prisma_1.prisma.project.findMany({
            where,
            skip,
            take: limit,
            orderBy: { [sortBy]: sortOrder },
            include: {
                images: { orderBy: { displayOrder: 'asc' } },
                technologies: { include: { technology: true } },
            },
        }),
        prisma_1.prisma.project.count({ where }),
    ]);
    return { projects, total, page, limit };
};
exports.findAllProjects = findAllProjects;
const findProjectById = (id) => {
    return prisma_1.prisma.project.findUnique({
        where: { id },
        include: {
            images: { orderBy: { displayOrder: 'asc' } },
            technologies: { include: { technology: true } },
        },
    });
};
exports.findProjectById = findProjectById;
const findProjectBySlug = (slug) => {
    return prisma_1.prisma.project.findUnique({
        where: { slug },
        include: {
            images: { orderBy: { displayOrder: 'asc' } },
            technologies: { include: { technology: true } },
        },
    });
};
exports.findProjectBySlug = findProjectBySlug;
const createProject = (data) => {
    return prisma_1.prisma.project.create({
        data,
        include: {
            images: { orderBy: { displayOrder: 'asc' } },
            technologies: { include: { technology: true } },
        },
    });
};
exports.createProject = createProject;
const updateProject = (id, data) => {
    return prisma_1.prisma.project.update({
        where: { id },
        data,
        include: {
            images: { orderBy: { displayOrder: 'asc' } },
            technologies: { include: { technology: true } },
        },
    });
};
exports.updateProject = updateProject;
const deleteProject = (id) => {
    return prisma_1.prisma.project.delete({
        where: { id },
    });
};
exports.deleteProject = deleteProject;
const findFeaturedProjects = () => {
    return prisma_1.prisma.project.findMany({
        where: { published: true, featured: true },
        orderBy: { displayOrder: 'asc' },
        include: {
            images: { orderBy: { displayOrder: 'asc' } },
            technologies: { include: { technology: true } },
        },
    });
};
exports.findFeaturedProjects = findFeaturedProjects;
//# sourceMappingURL=repository.js.map