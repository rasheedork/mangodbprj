import React, { useState,useEffect } from "react";


export default function Customer() {
  const [form, setForm] = useState({
    GP_code: "",
    Reseller_Name: "",    
    Reseller_Type: "",    
    Name: "",
    contact_Name: "",
    Mobile: "",    
    Mobile_1: "",    
    Region: "",
    City: "",
    Address: "",        
    Email: "",
    emp_id: "",
    paci: "",
    VAT_ID: "",
    Latitude: "",
    Longitude: "",    
    bal_amt: ""
  });

    const [customer, setcustomer] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const handleChange = (e) => {
      setForm({ ...form, [e.target.name]: e.target.value });
    };

 // ====================Fetch customer====================

  useEffect(() => {
    fetch("http://localhost:5000/customer_master")
      .then(res => res.json())
      .then(data => setcustomer(data));
  }, []);
  //const handleChange = (e) => {
  //  setForm({ ...form, [e.target.name]: e.target.value });
  //};

  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = editingId ? "PUT" : "POST";
    const url = editingId
      ? `http://localhost:5000/customer_master/${editingId}`
      : "http://localhost:5000/customer_master";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    //==================================================
    // Reset form
    setForm({
         GP_code: "",
    Reseller_Name: "",    
    Reseller_Type: "",    
    Name: "",
    contact_Name: "",
    Mobile: "",    
    Mobile_1: "",    
    Region: "",
    City: "",
    Address: "",        
    Email: "",
    emp_id: "",
    paci: "",
    VAT_ID: "",
    Latitude: "",
    Longitude: "",    
    bal_amt: ""
     });
    setEditingId(null);
    //===========================================
    // Refresh list
    const updated = await fetch("http://localhost:5000/customer_master").then(res => res.json());
    setcustomer(updated);
  };

  const handleEdit = (customer) => {
    const { _id, ...rest } = customer;
    setForm(rest);
    //setForm(customer);
    setEditingId(customer._id);
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/customer_master/${id}`, { method: "DELETE" });
    setcustomer(customer.filter((v) => v._id !== id));
  };
    // =============================================
  return (
    <div>
      <h2>Customer Form</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ width: "100%" }}><input name="GP_code" placeholder="ERP/GP Code"  style={{ width: "100%" }}  value={form.GP_code} onChange={handleChange} /></div>
         <div style={{ flexDirection: 'row',width: "100%"  }} ><input name="Reseller_Name" style={{ width: "100%" }} placeholder="Shop Name"    value={form.Reseller_Name} onChange={handleChange} />
        <input name="Reseller_Type" placeholder="Shop Type"  value={form.Reseller_Type} onChange={handleChange} /></div>
         <div><input name="Name" placeholder="👩‍💼contact Name" value={form.Name} onChange={handleChange} />
         <input name="Mobile" placeholder="📱Mobile 1" value={form.Mobile} onChange={handleChange} /></div>
        <div><input name="contact_Name" placeholder="👩‍💼🦸‍♂️contact Name 2" value={form.contact_Name} onChange={handleChange} />
        <input name="Mobile_1" placeholder="📱Mobile 2" value={form.Mobile_1} onChange={handleChange} /></div>
        <div><input name="Email" placeholder="✉️Email" value={form.Email} onChange={handleChange} /></div>
        <div><input name="Region" placeholder="Region" value={form.Region} onChange={handleChange} />
        <input name="City" placeholder="City" value={form.City} onChange={handleChange} /></div>
        <div><input name="Address" placeholder="📭Address" value={form.Address} onChange={handleChange} /></div>
        <div><input name="paci" placeholder="paci" value={form.paci} onChange={handleChange} />
        <input name="VAT_ID" placeholder="VAT ID" value={form.VAT_ID} onChange={handleChange} /></div>
        <div><input name="Latitude" placeholder="📍Latitude" value={form.Latitude} onChange={handleChange} />
        <input name="Longitude" placeholder="📍Longitude" value={form.Longitude} onChange={handleChange} /></div>
         <button type="submit">{editingId ? " 🖍Update" : "➕Save"}</button>
         <button type="submit">cancel</button>
        <button type="submit">Close</button>
      </form>
        <h2>Customer List</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ERP/GP Code</th>
            <th>Reseller_Name</th>
            <th>Name</th>
            <th>Mobile</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customer.map((cus) => (
            <tr key={cus._id}>
              <td>{cus.GP_code}</td>
              <td>{cus.Reseller_Name}</td>
              <td>{cus.Name}</td>
              <td>{cus.Mobile}</td>
              <td>
                <button onClick={() => handleEdit(cus)}>Edit</button>
                <button onClick={() => handleDelete(cus._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>


  );
}



   
