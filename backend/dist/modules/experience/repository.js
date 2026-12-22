"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteExperience = exports.updateExperience = exports.createExperience = exports.findExperienceById = exports.findAllExperience = void 0;
const prisma_1 = require("../../config/prisma");
const findAllExperience = async (query, adminMode = false) => {
    const { page, limit, sortBy, sortOrder, isVisible, search } = query;
    const skip = (page - 1) * limit;
    const where = {};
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
        prisma_1.prisma.experience.findMany({
            where,
            skip,
            take: limit,
            orderBy: { [sortBy]: sortOrder },
            include: {
                technologies: { include: { technology: true } },
            },
        }),
        prisma_1.prisma.experience.count({ where }),
    ]);
    return { experience, total, page, limit };
};
exports.findAllExperience = findAllExperience;
const findExperienceById = (id) => {
    return prisma_1.prisma.experience.findUnique({
        where: { id },
        include: {
            technologies: { include: { technology: true } },
        },
    });
};
exports.findExperienceById = findExperienceById;
const createExperience = (data) => {
    return prisma_1.prisma.experience.create({
        data,
        include: {
            technologies: { include: { technology: true } },
        },
    });
};
exports.createExperience = createExperience;
const updateExperience = (id, data) => {
    return prisma_1.prisma.experience.update({
        where: { id },
        data,
        include: {
            technologies: { include: { technology: true } },
        },
    });
};
exports.updateExperience = updateExperience;
const deleteExperience = (id) => {
    return prisma_1.prisma.experience.delete({
        where: { id },
    });
};
exports.deleteExperience = deleteExperience;
//# sourceMappingURL=repository.js.map