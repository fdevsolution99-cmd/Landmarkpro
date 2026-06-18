import api from "./api";

export const createAGPA =
 (data: any) =>
  api.post(
   "/agpa",
   data
  );

export const getAGPAList =
 () => api.get("/agpa");