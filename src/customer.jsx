import React, { useState } from "react";

export default function Customer() {
  const [form, setForm] = useState({
    Customer_Name: "",
    City: "",
    Email: "",
    Mobile: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Customer Saved:", form);
    // Later you will POST to backend API
  };

  return (
    <div>
      <h2>Customer Form</h2>
      <form onSubmit={handleSubmit}>
        <input name="Customer_Name" placeholder="Customer Name" value={form.Customer_Name} onChange={handleChange} />
        <input name="City" placeholder="City" value={form.City} onChange={handleChange} />
        <input name="Email" placeholder="Email" value={form.Email} onChange={handleChange} />
        <input name="Mobile" placeholder="Mobile" value={form.Mobile} onChange={handleChange} />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}
