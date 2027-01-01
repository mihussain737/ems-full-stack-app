import { employeeApi } from "../apis/employeeApi"

export const getAllEmployees=()=> async (dispatch)=>{
    dispatch({
        type:"GET_EMPLOYEE_REQUEST"
    })
    debugger
    try {
        const response=await employeeApi.get("/employees")
        console.log(response)
        dispatch({
            type:"GET_EMPLOYEE_SUCCESS",payload:response.data
        })
    } catch (error) {
        console.log(error)
    }
}