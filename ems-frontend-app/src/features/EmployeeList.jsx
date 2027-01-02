import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllEmployees } from '../actions/EmployeeActions'

const EmployeeList = () => {
  const dispatch = useDispatch()
  const { employee, error, loading } = useSelector((state) => state.employee) || {}
  const list = Array.isArray(employee) ? employee.filter(Boolean) : []

  useEffect(() => {
    dispatch(getAllEmployees())
  }, [dispatch])

  const renderRows = () => {
    if (list.length === 0) {
      return (
        <tr>
          <td colSpan={3} className='px-4 py-6 text-center text-gray-500'>
            No employees found.
          </td>
        </tr>
      )
    }

    return list.map((emp) => (
      <tr key={emp._id || emp.id || emp.email} className='even:bg-blue-50 hover:bg-blue-100 transition-colors'>
        <td className='px-6 py-4'>
          <div className='flex items-center gap-3'>
            <span className='flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 font-semibold text-white'>
              {emp.name?.charAt(0).toUpperCase()}
            </span>
            <span className='font-medium text-blue-950'>{emp.name}</span>
          </div>
        </td>
        <td className='px-6 py-4 text-slate-600'>{emp.email}</td>
        <td className='px-6 py-4 text-slate-600 whitespace-nowrap'>{emp.mobile}</td>
      </tr>
    ))
  }

  return (
    <div className='min-h-screen bg-blue-50 px-4 py-10'>
      <div className='mx-auto max-w-4xl overflow-hidden rounded-xl border border-blue-200 bg-white shadow-lg'>
        <div className='flex items-center justify-between bg-blue-700 px-6 py-5'>
          <h2 className='text-2xl font-bold text-white'>List of Employees</h2>
          {!loading && !error && (
            <span className='rounded-full bg-white px-3 py-1 text-sm font-semibold text-blue-700'>
              Total: {list.length}
            </span>
          )}
        </div>

        {loading ? (
          <div className='flex flex-col items-center gap-3 py-10 text-blue-700'>
            <div className='h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-700' />
            <p>Loading employees...</p>
          </div>
        ) : error ? (
          <p className='m-6 rounded-lg border border-red-200 bg-red-50 p-4 text-center text-red-700'>
            Could not load employees: {error.message || String(error)}
          </p>
        ) : (
          <div className='overflow-x-auto'>
            <table className='w-full text-left'>
              <thead className='bg-blue-100 text-blue-900'>
                <tr>
                  <th className='px-6 py-3 font-semibold'>Name</th>
                  <th className='px-6 py-3 font-semibold'>Email</th>
                  <th className='px-6 py-3 font-semibold'>Phone</th>
                </tr>
              </thead>
              <tbody className='divide-y divide-blue-100'>{renderRows()}</tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default EmployeeList