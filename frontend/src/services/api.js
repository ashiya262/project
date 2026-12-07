
import axios from "axios";

// Vite proxy forwards /api requests to FastAPI
const api = axios.create({
  baseURL: "",
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach authentication token to protected API requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("battery_access_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// AUTHENTICATION

export async function registerUser(email, password) {
  const response = await api.post("/api/auth/register", {
    email: email.trim(),
    password,
  });

  return response.data;
}

export async function loginUser(email, password) {
  const response = await api.post("/api/auth/login", {
    email: email.trim(),
    password,
  });

  localStorage.setItem(
    "battery_access_token",
    response.data.access_token
  );

  return response.data;
}

export async function getCurrentUser() {
  const response = await api.get("/api/auth/me");
  return response.data;
}

export function logoutUser() {
  localStorage.removeItem("battery_access_token");
}

// BATTERY INVENTORY

export async function getBatteries() {
  const response = await api.get("/api/batteries");
  return response.data;
}

export async function getBattery(batteryId) {
  const response = await api.get(
    `/api/batteries/${encodeURIComponent(batteryId)}`
  );
  return response.data;
}

export async function createBattery(data) {
  const response = await api.post("/api/batteries", data);
  return response.data;
}

export async function updateBattery(batteryId, data) {
  const response = await api.put(
    `/api/batteries/${encodeURIComponent(batteryId)}`,
    data
  );
  return response.data;
}

// BATTERY HEALTH AND PREDICTION

export async function getBatterySOH(batteryId) {
  const response = await api.get(
    `/api/batteries/${encodeURIComponent(batteryId)}/soh`
  );
  return response.data;
}

export async function getBatteryRUL(batteryId) {
  const response = await api.get(
    `/api/batteries/${encodeURIComponent(batteryId)}/rul`
  );
  return response.data;
}

export async function getBatteryPrediction(batteryId) {
  const response = await api.get(
    `/api/batteries/${encodeURIComponent(batteryId)}/prediction`
  );
  return response.data;
}

export async function getBatteryDecision(batteryId) {
  const response = await api.get(
    `/api/batteries/${encodeURIComponent(batteryId)}/decision`
  );
  return response.data;
}

export async function getDecisionExplanation(batteryId) {
  const response = await api.get(
    `/api/batteries/${encodeURIComponent(batteryId)}/decision/why`
  );
  return response.data;
}

export async function getSecondLife(batteryId) {
  const response = await api.get(
    `/api/batteries/${encodeURIComponent(batteryId)}/second-life`
  );
  return response.data;
}

// BATTERY READINGS AND HISTORY

export async function getBatteryReadings(batteryId) {
  const response = await api.get(
    `/api/batteries/${encodeURIComponent(batteryId)}/readings`
  );
  return response.data;
}

export async function addBatteryReading(batteryId, readingData) {
  const response = await api.post(
    `/api/batteries/${encodeURIComponent(batteryId)}/readings`,
    readingData
  );
  return response.data;
}

export async function getBatteryHistory(batteryId) {
  const response = await api.get(
    `/api/batteries/${encodeURIComponent(batteryId)}/history`
  );
  return response.data;
}

// DASHBOARD

export async function getDashboardSummary() {
  const response = await api.get("/api/dashboard/summary");
  return response.data;
}

// ANALYTICS

export async function getSOHAnalytics() {
  const response = await api.get("/api/analytics/soh");
  return response.data;
}

export async function getTemperatureAnalytics() {
  const response = await api.get("/api/analytics/temperature");
  return response.data;
}

export async function getVoltageAnalytics() {
  const response = await api.get("/api/analytics/voltage");
  return response.data;
}

// ALERTS

export async function getAlerts() {
  const response = await api.get("/api/alerts");
  return response.data;
}

export async function getBatteryAlerts(batteryId) {
  const response = await api.get(
    `/api/batteries/${encodeURIComponent(batteryId)}/alerts`
  );
  return response.data;
}

export async function markAlertAsRead(alertId) {
  const response = await api.put(`/api/alerts/${alertId}/read`);
  return response.data;
}

// OTHER BATTERY OPERATIONS

export async function reassessBattery(batteryId) {
  const response = await api.post(
    `/api/batteries/${encodeURIComponent(batteryId)}/reassessment`
  );
  return response.data;
}

export async function getBatteryPassport(batteryId) {
  const response = await api.get(
    `/api/batteries/${encodeURIComponent(batteryId)}/passport`
  );
  return response.data;
}

export async function runWhatIf(batteryId, scenario) {
  const response = await api.post(
    `/api/batteries/${encodeURIComponent(batteryId)}/what-if`,
    scenario
  );
  return response.data;
}

export default api;
