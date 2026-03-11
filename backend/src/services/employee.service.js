import Employee from "../models/employee.model.js";

export const createEmployee = async (data) => {
  return await Employee.create(data);
};

export const getEmployees = async (search) => {

  const query = {
    deleted_at: null
  };

  if (search) {
    query.email = { $regex: search, $options: "i" };
  }

  return await Employee.find(query);
};

export const updateEmployee = async (id, data) => {
  return await Employee.findByIdAndUpdate(id, data, { new: true });
};

export const deleteEmployee = async (id) => {
  return await Employee.findByIdAndUpdate(id, {
    deleted_at: new Date()
  });
};