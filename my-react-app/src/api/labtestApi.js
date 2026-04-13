import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000";

export const getLabTests = () =>
  axios.get(`${BASE_URL}/labtests`);

export const addLabTest = (data) =>
  axios.post(`${BASE_URL}/labtests`, data);

export const updateLabTest = (id, data) =>
  axios.put(`${BASE_URL}/labtests/${id}`, data);

export const deleteLabTest = (id) =>
  axios.delete(`${BASE_URL}/labtests/${id}`);
