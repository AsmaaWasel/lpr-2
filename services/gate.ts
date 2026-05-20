import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE;

const API = `${API_BASE}/gates`;

// GET ALL
export const getGates = async () => {
  const res = await axios.get(API);
  return res.data;
};

// CREATE
export const createGate = async (data: {
  name: string;
  desc: string;
  ip: string;
}) => {
  const res = await axios.post(API, data);
  return res.data;
};

// UPDATE
export const updateGate = async (
  id: number,
  data: {
    name: string;
    desc: string;
    ip: string;
  },
) => {
  const res = await axios.patch(`${API}/${id}`, data);
  return res.data;
};

// DELETE
export const deleteGate = async (id: number) => {
  const res = await axios.delete(`${API}/${id}`);
  return res.data;
};
