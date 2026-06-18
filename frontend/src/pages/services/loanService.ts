import api from "./api";

export const applyLoan = (
  data: any
) =>
  api.post(
    "/loans",
    data
  );

export const getLoans = () =>
  api.get("/loans");