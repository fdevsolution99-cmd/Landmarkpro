import api from "./api";

export const getCases = () =>
  api.get("/litigation");

export const createCase = (
  data: any
) =>
  api.post(
    "/litigation",
    data
  );

export const updateCase = (
  id: number,
  data: any
) =>
  api.put(
    `/litigation/${id}`,
    data
  );

export const deleteCase = (
  id: number
) =>
  api.delete(
    `/litigation/${id}`
  );