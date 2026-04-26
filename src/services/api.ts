import axios from 'axios';
import { auth } from '../config/firebase';


const api = axios.create({
  baseURL: 'https://api-flow-211563367514.europe-west1.run.app/api/tools', 
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use(async (config) => {
  try {
    // בודק אם יש משתמש מחובר
    if (auth.currentUser) {
      // מושך את הטוקן המעודכן מפיירבייס
      const token = await auth.currentUser.getIdToken();
      // מדביק את הטוקן לכותרות (Headers) בדיוק כמו שעשינו ב-Postman
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (error) {
    console.error("Error attaching token:", error);
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default api;