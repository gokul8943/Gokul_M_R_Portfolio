"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTechnology = exports.updateTechnology = exports.createTechnology = exports.findTechnologyById = exports.findAllTechnologies = void 0;
const prisma_1 = require("../../config/prisma");
const findAllTechnologies = async (query, adminMode = false) => {
    const { page, limit, sortBy, sortOrder, category, isVisible, search } = query;
    const skip = (page - 1) * limit;
    const where = {};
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
        prisma_1.prisma.technology.findMany({
            where,
            skip,
            take: limit,
            orderBy: { [sortBy]: sortOrder },
        }),
        prisma_1.prisma.technology.count({ where }),
    ]);
    return { technologies, total, page, limit };
};
exports.findAllTechnologies = findAllTechnologies;
const findTechnologyById = (id) => {
    return prisma_1.prisma.technology.findUnique({
        where: { id },
        include: {
            projects: { include: { project: true } },
            experiences: { include: { experience: true } },
        },
    });
};
exports.findTechnologyById = findTechnologyById;
const createTechnology = (data) => {
    return prisma_1.prisma.technology.create({
        data,
    });
};
exports.createTechnology = createTechnology;
const updateTechnology = (id, data) => {
    return prisma_1.prisma.technology.update({
        where: { id },
        data,
    });
};
exports.updateTechnology = updateTechnology;
const deleteTechnology = (id) => {
    return prisma_1.prisma.technology.delete({
        where: { id },
    });
};
exports.deleteTechnology = deleteTechnology;
//# sourceMappingURL=repository.js.map