import {configureStore} from '@reduxjs/toolkit'
import { EmployeeReducer } from '../reducer/employeeReducer'

export const store= configureStore({
    reducer:{
        employee: EmployeeReducer
    }
})