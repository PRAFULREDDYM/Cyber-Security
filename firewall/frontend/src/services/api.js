import axios from 'axios';

const API_BASE = 'http://localhost:5001/api';

export const api = {
  getStats: async () => {
    const res = await axios.get(`${API_BASE}/stats`);
    return res.data;
  },
  
  getZones: async () => {
    const res = await axios.get(`${API_BASE}/zones`);
    return res.data;
  },
  
  getRules: async () => {
    const res = await axios.get(`${API_BASE}/rules`);
    return res.data;
  },
  
  addRule: async (rule) => {
    const res = await axios.post(`${API_BASE}/rules`, rule);
    return res.data;
  },
  
  deleteRule: async (id) => {
    const res = await axios.delete(`${API_BASE}/rules/${id}`);
    return res.data;
  },
  
  getNAT: async () => {
    const res = await axios.get(`${API_BASE}/nat`);
    return res.data;
  },
  
  addNAT: async (nat) => {
    const res = await axios.post(`${API_BASE}/nat`, nat);
    return res.data;
  },
  
  getLogs: async (limit = 100, type = null) => {
    const params = type ? { limit, type } : { limit };
    const res = await axios.get(`${API_BASE}/logs`, { params });
    return res.data;
  },
  
  getAnalytics: async () => {
    const res = await axios.get(`${API_BASE}/analytics`);
    return res.data;
  },
  
  getThreats: async () => {
    const res = await axios.get(`${API_BASE}/threats`);
    return res.data;
  },
  
  startSimulation: async () => {
    const res = await axios.post(`${API_BASE}/simulate/start`);
    return res.data;
  },
  
  stopSimulation: async () => {
    const res = await axios.post(`${API_BASE}/simulate/stop`);
    return res.data;
  },
  
  testPacket: async (packet) => {
    const res = await axios.post(`${API_BASE}/test-packet`, packet);
    return res.data;
  }
};

