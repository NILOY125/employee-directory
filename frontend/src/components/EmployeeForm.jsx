import { Modal, Form, Input, InputNumber, Select, message } from "antd";
import { useEffect } from "react";
import { addEmployee, updateEmployee } from "../api/employeeApi";

const { Option } = Select;

export default function EmployeeForm({
    open,
    setOpen,
    editData,
    refresh
}) {

    const [form] = Form.useForm();

    useEffect(() => {
        if (editData) {
            form.setFieldsValue(editData);
        } else {
            form.resetFields();
        }
    }, [editData]);

    const handleSubmit = async (values) => {
        try {

            if (editData) {
                await updateEmployee(editData._id, values);
                message.success("Employee updated");
            } else {
                await addEmployee(values);
                message.success("Employee added");
            }

            refresh();
            setOpen(false);
            form.resetFields();

        } catch (err) {
            message.error("Something went wrong");
        }
    };

    return (
        <Modal
            title={editData ? "Edit Employee" : "Add Employee"}
            open={open}
            onCancel={() => setOpen(false)}
            onOk={() => form.submit()}
            okText={editData ? "Update" : "Create"}
        >
            <Form
                form={form}
                layout="vertical"
                onFinish={handleSubmit}
            >

                <Form.Item
                    label="Name"
                    name="name"
                    rules={[{ required: true }]}
                >
                    <Input placeholder="Enter name" />
                </Form.Item>

                <Form.Item
                    label="Email"
                    name="email"
                    rules={[{ required: true }]}
                >
                    <Input placeholder="Enter email" />
                </Form.Item>

                <Form.Item
                    label="Phone"
                    name="phone"
                    rules={[
                        { required: true, message: "Please enter phone number" },
                        { pattern: /^[0-9]{10}$/, message: "Phone must be 10 digits" }
                    ]}
                >
                    <Input
                        placeholder="Enter phone number"
                        maxLength={10}
                        onKeyDown={(e) => {
                            if (!/[0-9]/.test(e.key) && e.key !== "Backspace" && e.key !== "Tab") {
                                e.preventDefault();
                            }
                        }}
                    />
                </Form.Item>

                <Form.Item
                    label="Department"
                    name="department"
                    rules={[{ required: true }]}
                >
                    <Select placeholder="Select department">
                        <Option value="Engineering">Engineering</Option>
                        <Option value="IT">IT</Option>
                        <Option value="HR">HR</Option>
                        <Option value="Finance">Finance</Option>
                    </Select>
                </Form.Item>

            </Form>
        </Modal>
    );
}