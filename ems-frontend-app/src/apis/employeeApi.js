import axios from "axios"

export const employeeApi=axios.create({
    baseURL: `${import.meta.env.VITE_BACKEND_EMPLOYEE_URL}`,
    headers:{
        "Content-Type":"application/json"
    }
})