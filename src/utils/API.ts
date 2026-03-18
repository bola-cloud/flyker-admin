import axios from "axios";

const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "https://api.epicsm.goviral.ma",
});

export default API;
