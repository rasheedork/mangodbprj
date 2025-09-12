import React, { useEffect, useState } from "react";

export default function Employee() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/employees")
      .then(res => res.json())
      .then(data => setEmployees(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>Employee List</h1>
      <ul>
        {employees.map(emp => (
          <li key={emp._id}>
            {emp.Emp_name} - {emp.department} - {emp.Email}
          </li>
        ))}
      </ul>
    </div>
  );
}
