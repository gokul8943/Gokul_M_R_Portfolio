import {
  findAllTechnologies,
  findTechnologyById,
  createTechnology,
  updateTechnology,
  deleteTechnology,
} from './repository';
import type { CreateTechnologyInput, UpdateTechnologyInput } from './validation';

export const getTechnologies = (query: any, adminMode = false) => {
  return findAllTechnologies(query, adminMode);
};

export const getTechnologyById = (id: string) => {
  return findTechnologyById(id);
};

export const createTechnologyService = (input: CreateTechnologyInput) => {
  return createTechnology(input);
};

export const updateTechnologyService = (id: string, input: UpdateTechnologyInput) => {
  return updateTechnology(id, input);
};

export const deleteTechnologyService = (id: string) => {
  return deleteTechnology(id);
};
