

const initialState={
    employee:null,
    error:null,
    loading:false
}

export const EmployeeReducer=(state=initialState, action)=>{
    switch(action.type){
        case "GET_EMPLOYEE_REQUEST":
            return{
                ...state,
                loading:true,
                error:null
            }
        case "GET_EMPLOYEE_SUCCESS":
            return{
                employee:action.payload,
                loading:false,
                error:null``
            }
        
        default:
            return state;
    }
}