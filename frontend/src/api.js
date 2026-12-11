import axios from "axios";


export const API_BASE_URL = (import.meta.env.VITE_API_URL || (import.meta.env.DEV ? "http://localhost:3000" : window.location.origin)).replace(/\/+$/, "");
const api=axios.create({baseURL: API_BASE_URL})

api.interceptors.request.use((config)=>{
    const token=localStorage.getItem("Token")
    if(token) config.headers.Authorization=`Bearer ${token}`
    return config
})



export default api
