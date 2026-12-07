import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function setToken(token) {
  if (token) localStorage.setItem("token", token);
}

export function clearToken() {
  localStorage.removeItem("token");
}

export function getToken() {
  return localStorage.getItem("token");
}

export async function signup(payload) {
  const { data } = await api.post("/api/auth/signup", payload);
  setToken(data.token);
  return data;
}

export async function login(payload) {
  const { data } = await api.post("/api/auth/login", payload);
  setToken(data.token);
  return data;
}

export async function fetchMe() {
  const { data } = await api.get("/api/auth/me");
  return data.user;
}

export async function listStudents() {
  const { data } = await api.get("/api/students");
  return data.students;
}

export async function createStudent(payload) {
  const { data } = await api.post("/api/students", payload);
  return data.student;
}

export async function updateStudent(id, payload) {
  const { data } = await api.put(`/api/students/${id}`, payload);
  return data.student;
}

export async function deleteStudent(id) {
  const { data } = await api.delete(`/api/students/${id}`);
  return data;
}

export default api;
