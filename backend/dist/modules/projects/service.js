"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteProjectService = exports.updateProjectService = exports.createProjectService = exports.getProjectBySlug = exports.getFeaturedProjects = exports.getProjects = void 0;
const prisma_1 = require("../../config/prisma");
const repository_1 = require("./repository");
const getProjects = (query, adminMode = false) => {
    return (0, repository_1.findAllProjects)(query, adminMode);
};
exports.getProjects = getProjects;
const getFeaturedProjects = () => {
    return (0, repository_1.findFeaturedProjects)();
};
exports.getFeaturedProjects = getFeaturedProjects;
const getProjectBySlug = (slug) => {
    return (0, repository_1.findProjectBySlug)(slug);
};
exports.getProjectBySlug = getProjectBySlug;
const createProjectService = async (input) => {
    const { technologyIds, thumbnail, githubUrl, liveDemoUrl, ...projectData } = input;
    return (0, repository_1.createProject)({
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
exports.createProjectService = createProjectService;
const updateProjectService = async (id, input) => {
    const { technologyIds, ...projectData } = input;
    // Delete existing technology links if updating
    if (technologyIds !== undefined) {
        await prisma_1.prisma.projectTechnology.deleteMany({
            where: { projectId: id },
        });
        for (const technologyId of technologyIds) {
            await prisma_1.prisma.projectTechnology.create({
                data: { projectId: id, technologyId },
            });
        }
    }
    return (0, repository_1.updateProject)(id, projectData);
};
exports.updateProjectService = updateProjectService;
const deleteProjectService = (id) => {
    return (0, repository_1.deleteProject)(id);
};
exports.deleteProjectService = deleteProjectService;
//# sourceMappingURL=service.js.map