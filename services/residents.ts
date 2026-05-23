import { Resident } from "@/modules/lpr/types/resident";
import api from "./api";

export type GetResidentsResponse = {
  total: number;
  count: number;
  data: Resident[];
};

// =========================
// GET ALL (PAGINATION)
// =========================
export const getResidents = async (
  page: number = 1,
  limit: number = 10,
): Promise<GetResidentsResponse> => {
  const skip = (page - 1) * limit;

  const res = await api.get("/residents", {
    params: { skip, limit },
  });

  return res.data;
};

// =========================
// CREATE
// =========================
export const createResident = async (data: Partial<Resident>) => {
  const res = await api.post("/residents", data);
  return res.data;
};

// =========================
// UPDATE
// =========================
export const updateResident = async (id: number, data: Partial<Resident>) => {
  const res = await api.put(`/residents/${id}`, data);
  return res.data;
};

// =========================
// DELETE
// =========================
export const deleteResident = async (id: number) => {
  const res = await api.delete(`/residents/${id}`);
  return res.data;
};
