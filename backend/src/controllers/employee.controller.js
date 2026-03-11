import * as employeeService from "../services/employee.service.js";

export const addEmployee = async (req, res) => {

  const employee = await employeeService.createEmployee(req.body);

  res.json({
    success: true,
    data: employee
  });
};

export const getEmployees = async (req, res) => {

  const { search } = req.query;

  const employees = await employeeService.getEmployees(search);

  res.json({
    success: true,
    data: employees
  });
};

export const updateEmployee = async (req, res) => {

  const employee = await employeeService.updateEmployee(
    req.params.id,
    req.body
  );

  res.json({
    success: true,
    data: employee
  });
};

export const deleteEmployee = async (req, res) => {

  await employeeService.deleteEmployee(req.params.id);

  res.json({
    success: true,
    message: "Employee deleted"
  });
};