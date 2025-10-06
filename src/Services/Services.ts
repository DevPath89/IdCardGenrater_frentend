import axios from "axios";

const BASE_URL = "http://localhost:8000/api";

// ---------------- Admin ----------------
export const adminLogin = async (data: any) => axios.post(`${BASE_URL}/admin-login`, data);
export const getAdminData = async () => axios.get(`${BASE_URL}/admin-view-card`);

// ---------------- User ----------------
export const UserLogin = async (data: any) => axios.post(`${BASE_URL}/user-login`, data);
export const UserRegister = async (data: any) => axios.post(`${BASE_URL}/user-registration`, data);

// ---------------- Card Generate ----------------
export const CardGernator = async (formData: FormData) =>
  axios.post(`${BASE_URL}/generate-userid-card`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

// ---------------- Fetch User Card Data ----------------
export const getUserCards = async () => axios.get(`${BASE_URL}/user-view-card`);

// ---------------- Delete User Card ----------------
export const deleteUserCard = async (enrollment: string) =>
  axios.delete(`${BASE_URL}/delete-user-card/${enrollment}`);
