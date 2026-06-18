import api from "./api";

export const createGPA = (
 data: any
) =>
 api.post(
  "/gpa",
  data
 );

export const getGPAList = () =>
 api.get("/gpa");