"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteProject = exports.updateProject = exports.createProject = exports.getProjectById = exports.getProject = exports.getFeatured = exports.listProjects = void 0;
const service_1 = require("./service");
const repository_1 = require("./repository");
const listProjects = async (req, res) => {
    const query = {
        page: req.query.page ? Number(req.query.page) : 1,
        limit: req.query.limit ? Number(req.query.limit) : 20,
        sortBy: req.query.sortBy || 'displayOrder',
        sortOrder: req.query.sortOrder || 'asc',
        featured: req.query.featured !== undefined ? req.query.featured === 'true' : undefined,
        published: req.query.published !== undefined ? req.query.published === 'true' : undefined,
        category: req.query.category || undefined,
        search: req.query.search || undefined,
    };
    const isAdmin = req.query.admin === 'true';
    const result = await (0, service_1.getProjects)(query, isAdmin);
    res.json({
        success: true,
        data: result.projects,
        meta: {
            page: result.page,
            limit: result.limit,
            total: result.total,
            totalPages: Math.ceil(result.total / result.limit),
        },
    });
};
exports.listProjects = listProjects;
const getFeatured = async (_req, res) => {
    const projects = await (0, service_1.getFeaturedProjects)();
    res.json({
        success: true,
        data: projects,
    });
};
exports.getFeatured = getFeatured;
const getProject = async (req, res) => {
    const { slug } = req.params;
    const project = await (0, service_1.getProjectBySlug)(slug);
    if (!project) {
        res.status(404).json({
            success: false,
            error: 'Project not found',
            code: 'PROJECT_NOT_FOUND',
        });
        return;
    }
    res.json({
        success: true,
        data: project,
    });
};
exports.getProject = getProject;
const getProjectById = async (req, res) => {
    const { id } = req.params;
    const project = await (0, repository_1.findProjectById)(id);
    if (!project) {
        res.status(404).json({
            success: false,
            error: 'Project not found',
            code: 'PROJECT_NOT_FOUND',
        });
        return;
    }
    res.json({
        success: true,
        data: project,
    });
};
exports.getProjectById = getProjectById;
const createProject = async (req, res) => {
    const project = await (0, service_1.createProjectService)(req.body);
    res.status(201).json({
        success: true,
        message: 'Project created successfully',
        data: project,
    });
};
exports.createProject = createProject;
const updateProject = async (req, res) => {
    const { id } = req.params;
    const project = await (0, service_1.updateProjectService)(id, req.body);
    res.json({
        success: true,
        message: 'Project updated successfully',
        data: project,
    });
};
exports.updateProject = updateProject;
const deleteProject = async (req, res) => {
    const { id } = req.params;
    await (0, service_1.deleteProjectService)(id);
    res.json({
        success: true,
        message: 'Project deleted successfully',
    });
};
exports.deleteProject = deleteProject;
//# sourceMappingURL=controller.js.map