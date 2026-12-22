"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTechnology = exports.updateTechnology = exports.createTechnology = exports.listTechnologies = void 0;
const service_1 = require("./service");
const listTechnologies = async (req, res) => {
    const query = {
        page: req.query.page ? Number(req.query.page) : 1,
        limit: req.query.limit ? Number(req.query.limit) : 50,
        sortBy: req.query.sortBy || 'displayOrder',
        sortOrder: req.query.sortOrder || 'asc',
        category: req.query.category || undefined,
        isVisible: req.query.isVisible !== undefined ? req.query.isVisible === 'true' : undefined,
        search: req.query.search || undefined,
    };
    const isAdmin = req.query.admin === 'true';
    const result = await (0, service_1.getTechnologies)(query, isAdmin);
    res.json({
        success: true,
        data: result.technologies,
        meta: {
            page: result.page,
            limit: result.limit,
            total: result.total,
            totalPages: Math.ceil(result.total / result.limit),
        },
    });
};
exports.listTechnologies = listTechnologies;
const createTechnology = async (req, res) => {
    const technology = await (0, service_1.createTechnologyService)(req.body);
    res.status(201).json({
        success: true,
        message: 'Technology created successfully',
        data: technology,
    });
};
exports.createTechnology = createTechnology;
const updateTechnology = async (req, res) => {
    const { id } = req.params;
    const technology = await (0, service_1.updateTechnologyService)(id, req.body);
    res.json({
        success: true,
        message: 'Technology updated successfully',
        data: technology,
    });
};
exports.updateTechnology = updateTechnology;
const deleteTechnology = async (req, res) => {
    const { id } = req.params;
    await (0, service_1.deleteTechnologyService)(id);
    res.json({
        success: true,
        message: 'Technology deleted successfully',
    });
};
exports.deleteTechnology = deleteTechnology;
//# sourceMappingURL=controller.js.map