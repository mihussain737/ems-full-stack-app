package com.ems.Service;

import com.ems.entity.Employee;

import java.util.List;

public interface EmployeeService {

    Employee createEmployee(Employee employee);

    Employee getEmployee(Long id);

    List<Employee> getAllEmployees();

    void deleteEmployee(Long id);

    Employee updateEmployee(Long id,Employee employee);
}
