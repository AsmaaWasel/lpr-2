import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE;

const API = `${API_BASE}/cameras`;

// GET ALL
export const getCameras = async () => {
  const res = await axios.get(API);

  return res.data.data ?? res.data ?? [];
};

// GET ONE
export const getCamera = async (id: number) => {
  const res = await axios.get(`${API}/${id}`);
  return res.data;
};

// CREATE
export const createCamera = async (data: {
  location: string;
  username: string;
  password: string;
  ip_address: string;
  port: number;
  gate_id: number;
  notes?: string;
}) => {
  const res = await axios.post(API, data);
  return res.data;
};

// UPDATE (PATCH)
export const updateCamera = async (
  id: number,
  data: {
    location?: string;
    username?: string;
    password?: string;
    ip_address?: string;
    port?: number;
    gate_id?: number;
    notes?: string;
  },
) => {
  const res = await axios.patch(`${API}/${id}`, data);
  return res.data;
};

// DELETE
export const deleteCamera = async (id: number) => {
  const res = await axios.delete(`${API}/${id}`);
  return res.data;
};
