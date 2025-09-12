import React, { useState, useEffect } from "react";

export default function EmployeeForm() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    Emp_name: "",
    Emp_Description: "",
    Br_code: "",
    MOB: "",
    TEL: "",
    Email: "",
    Access_type: "",
    EMP_id: "",
    GP_code: "",
    department: ""
  });
  const [editingId, setEditingId] = useState(null);

  // Fetch employees
  useEffect(() => {
    fetch("http://localhost:5000/employee")
      .then(res => res.json())
      .then(data => setEmployees(data));
  }, []);

  // Handle form input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Save employee (Create or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = editingId ? "PUT" : "POST";
    const url = editingId
      ? `http://localhost:5000/employee/${editingId}`
      : "http://localhost:5000/employee";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setForm({
      Emp_name: "",
      Emp_Description: "",
      Br_code: "",
      MOB: "",
      TEL: "",
      Email: "",
      Access_type: "",
      EMP_id: "",
      GP_code: "",
      department: ""
    });
    setEditingId(null);

    const updated = await fetch("http://localhost:5000/employee").then(res => res.json());
    setEmployees(updated);
  };

  // Edit employee
  const handleEdit = (emp) => {
    const { _id, ...rest } = emp;
    setForm(rest);
    //setForm(emp);
    setEditingId(emp._id);
  };

  // Delete employee
  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/employee/${id}`, { method: "DELETE" });
    setEmployees(employees.filter((e) => e._id !== id));
  };

  return (
    <div style={{ padding: "5px" }}>
      <h2>{editingId ? "Edit Employee" : "Add Employee"}</h2>
      <form onSubmit={handleSubmit}>
        {Object.keys(form).map((key) => (
          <div key={key}>
            <input
              type="text"
              name={key}
              placeholder={key}
              value={form[key]}
              onChange={handleChange}
              required={key === "Emp_name"} // make name required
            />
          </div>
        ))}
        <button type="submit">{editingId ? "Update" : "Save"}</button>
      </form>

     <h2>Employee List</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Name</th>
            <th>Dept</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp._id}>
              <td>{emp.Emp_name}</td>
              <td>{emp.department}</td>
              <td>{emp.Email}</td>
              <td>{emp.MOB}</td>
              <td>
                <button onClick={() => handleEdit(emp)}>Edit</button>
                <button onClick={() => handleDelete(emp._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
