"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteExperience = exports.updateExperience = exports.createExperience = exports.listExperience = void 0;
const service_1 = require("./service");
const listExperience = async (req, res) => {
    const query = {
        page: req.query.page ? Number(req.query.page) : 1,
        limit: req.query.limit ? Number(req.query.limit) : 20,
        sortBy: req.query.sortBy || 'startDate',
        sortOrder: req.query.sortOrder || 'desc',
        isVisible: req.query.isVisible !== undefined ? req.query.isVisible === 'true' : undefined,
        search: req.query.search || undefined,
    };
    const isAdmin = req.query.admin === 'true';
    const result = await (0, service_1.getExperience)(query, isAdmin);
    res.json({
        success: true,
        data: result.experience,
        meta: {
            page: result.page,
            limit: result.limit,
            total: result.total,
            totalPages: Math.ceil(result.total / result.limit),
        },
    });
};
exports.listExperience = listExperience;
const createExperience = async (req, res) => {
    const experience = await (0, service_1.createExperienceService)(req.body);
    res.status(201).json({
        success: true,
        message: 'Experience created successfully',
        data: experience,
    });
};
exports.createExperience = createExperience;
const updateExperience = async (req, res) => {
    const { id } = req.params;
    const experience = await (0, service_1.updateExperienceService)(id, req.body);
    res.json({
        success: true,
        message: 'Experience updated successfully',
        data: experience,
    });
};
exports.updateExperience = updateExperience;
const deleteExperience = async (req, res) => {
    const { id } = req.params;
    await (0, service_1.deleteExperienceService)(id);
    res.json({
        success: true,
        message: 'Experience deleted successfully',
    });
};
exports.deleteExperience = deleteExperience;
//# sourceMappingURL=controller.js.map