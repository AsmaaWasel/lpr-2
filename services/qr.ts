import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE;

const API = `${API_BASE}/qr`;

// GENERATE QR
export const generateQR = async () => {
  const res = await axios.post(`${API}/generate`);

  return res.data;
};
