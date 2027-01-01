import React, { useEffect } from 'react'
import {useDispatch} from 'react-redux'
import { getAllEmployees } from '../actions/EmployeeActions';

const EmployeeList = () => {
    const dispatch=useDispatch();
    useEffect(()=>{
        dispatch(getAllEmployees())
    },[])
  return (
    <div>EmployeeList</div>
  )
}

export default EmployeeList