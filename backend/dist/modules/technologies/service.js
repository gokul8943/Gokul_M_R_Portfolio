"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTechnologyService = exports.updateTechnologyService = exports.createTechnologyService = exports.getTechnologyById = exports.getTechnologies = void 0;
const repository_1 = require("./repository");
const getTechnologies = (query, adminMode = false) => {
    return (0, repository_1.findAllTechnologies)(query, adminMode);
};
exports.getTechnologies = getTechnologies;
const getTechnologyById = (id) => {
    return (0, repository_1.findTechnologyById)(id);
};
exports.getTechnologyById = getTechnologyById;
const createTechnologyService = (input) => {
    return (0, repository_1.createTechnology)(input);
};
exports.createTechnologyService = createTechnologyService;
const updateTechnologyService = (id, input) => {
    return (0, repository_1.updateTechnology)(id, input);
};
exports.updateTechnologyService = updateTechnologyService;
const deleteTechnologyService = (id) => {
    return (0, repository_1.deleteTechnology)(id);
};
exports.deleteTechnologyService = deleteTechnologyService;
//# sourceMappingURL=service.js.map