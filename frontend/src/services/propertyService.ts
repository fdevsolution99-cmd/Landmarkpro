import api from "./api";

export const getProperties = () =>
  api.get("/properties");

export const getPropertyById = (
  id: number
) =>
  api.get(`/properties/${id}`);

export const createProperty = (
  data: any
) =>
  api.post("/properties", data);

export const updateProperty = (
  id: number,
  data: any
) =>
  api.put(`/properties/${id}`, data);

export const deleteProperty = (
  id: number
) =>
  api.delete(`/properties/${id}`);