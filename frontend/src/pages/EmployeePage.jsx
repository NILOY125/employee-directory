import { useEffect, useState } from "react";
import {
  Table,
  Button,
  Input,
  Space,
  Popconfirm,
  message
} from "antd";

import {
  getEmployees,
  deleteEmployee
} from "../api/employeeApi";

import EmployeeForm from "../components/EmployeeForm";

const { Search } = Input;

const EmployeePage = () => {

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [editData, setEditData] = useState(null);

  // Fetch employees
  const fetchEmployees = async (search = "") => {
    setLoading(true);

    try {
      const res = await getEmployees(search);
      setEmployees(res.data.data);
    } catch {
      message.error("Failed to load employees");
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Delete employee
  const handleDelete = async (id) => {
    try {
      await deleteEmployee(id);
      message.success("Employee deleted");
      fetchEmployees();
    } catch {
      message.error("Delete failed");
    }
  };

  // Search employee
  const handleSearch = (value) => {
    fetchEmployees(value);
  };

  const columns = [
    {
      title: "Name",
      dataIndex: "name"
    },
    {
      title: "Email",
      dataIndex: "email"
    },
    {
      title: "Phone",
      dataIndex: "phone"
    },
    {
      title: "Department",
      dataIndex: "department"
    },
    {
      title: "Action",
      render: (_, record) => (
        <Space>

          <Button
            type="primary"
            onClick={() => {
              setEditData(record);
              setOpen(true);
            }}
          >
            Edit
          </Button>

          <Popconfirm
            title="Delete employee?"
            onConfirm={() => handleDelete(record._id)}
          >
            <Button danger>
              Delete
            </Button>

          </Popconfirm>

        </Space>
      )
    }
  ];

  return (
    <div style={{ padding: "40px" }}>

      <Space
        style={{
          width: "100%",
          marginBottom: 20,
          justifyContent: "space-between"
        }}
      >

        <Button
          type="primary"
          onClick={() => {
            setEditData(null);
            setOpen(true);
          }}
        >
          Add Employee
        </Button>

        <Search
          placeholder="Search by email"
          style={{ width: 300 }}
          allowClear
          onSearch={handleSearch}
        />

      </Space>

      <Table
        rowKey="_id"
        columns={columns}
        dataSource={employees}
        loading={loading}
        pagination={{ pageSize: 5 }}
      />

      <EmployeeForm
        open={open}
        setOpen={setOpen}
        editData={editData}
        refresh={fetchEmployees}
      />

    </div>
  );
};

export default EmployeePage;