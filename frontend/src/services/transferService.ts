import api from "./api";

export const createTransfer =
 (data: any) =>
  api.post(
   "/transfer",
   data
  );

export const getTransfers =
 () =>
  api.get(
   "/transfer"
  );