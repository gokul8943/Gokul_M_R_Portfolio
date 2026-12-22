"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteExperienceService = exports.updateExperienceService = exports.createExperienceService = exports.getExperienceById = exports.getExperience = void 0;
const prisma_1 = require("../../config/prisma");
const repository_1 = require("./repository");
const getExperience = (query, adminMode = false) => {
    return (0, repository_1.findAllExperience)(query, adminMode);
};
exports.getExperience = getExperience;
const getExperienceById = (id) => {
    return (0, repository_1.findExperienceById)(id);
};
exports.getExperienceById = getExperienceById;
const createExperienceService = async (input) => {
    const { technologyIds, responsibilities, achievements, ...experienceData } = input;
    return (0, repository_1.createExperience)({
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
exports.createExperienceService = createExperienceService;
const updateExperienceService = async (id, input) => {
    const { technologyIds, responsibilities, achievements, ...experienceData } = input;
    if (technologyIds !== undefined) {
        await prisma_1.prisma.experienceTechnology.deleteMany({
            where: { experienceId: id },
        });
        for (const technologyId of technologyIds) {
            await prisma_1.prisma.experienceTechnology.create({
                data: { experienceId: id, technologyId },
            });
        }
    }
    return (0, repository_1.updateExperience)(id, experienceData);
};
exports.updateExperienceService = updateExperienceService;
const deleteExperienceService = (id) => {
    return (0, repository_1.deleteExperience)(id);
};
exports.deleteExperienceService = deleteExperienceService;
//# sourceMappingURL=service.js.map