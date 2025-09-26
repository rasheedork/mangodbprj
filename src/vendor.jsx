import React, { useState, useEffect } from "react";

export default function Vendor() {
  const [form, setForm] = useState({
    v_code:"",
    Vendor_ID:"",
    Vendor_Name: "",
    Company: "",
    e_mail: "",
    Fax: "",
    telephone: "",
    location: "",
    place: "",
    vat: "",
    Mobile: ""
  });
    const [vendors, setVendors] = useState([]);
    const [editingId, setEditingId] = useState(null);
 // ====================Fetch vendors====================
  useEffect(() => {
    fetch("http://localhost:5000/vendors")
      .then(res => res.json())
      .then(data => setVendors(data));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = editingId ? "PUT" : "POST";
    const url = editingId
      ? `http://localhost:5000/vendors/${editingId}`
      : "http://localhost:5000/vendors";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    //==================================================
    // Reset form
    setForm({v_code:"",Vendor_ID:"", Vendor_Name: "", Company: "", e_mail: "",Fax: "", telephone: "", location: "", place: "", vat: "", Mobile: "" });
    setEditingId(null);
    //===========================================
    // Refresh list
    const updated = await fetch("http://localhost:5000/vendors").then(res => res.json());
    setVendors(updated);
  };

  const handleEdit = (vendor) => {
    const { _id, ...rest } = vendor;
    setForm(rest);
    //setForm(vendor);
    setEditingId(vendor._id);
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/vendors/${id}`, { method: "DELETE" });
    setVendors(vendors.filter((v) => v._id !== id));
  };
    // =============================================

    

  return (
     <div style={{ padding: "5px" }}>
       
       <h2>{editingId ? "Edit Vendor" : "Add Vendor"}</h2>
      <form onSubmit={handleSubmit}>        
        <div >
          <div><input name="v_code" placeholder="no-Code" value={form.v_code} onChange={handleChange} /></div>
          <div><input name="Vendor_ID" placeholder="ERP/GP Code" value={form.Vendor_ID} onChange={handleChange} /></div>
          <div><input name="Vendor_Name" placeholder="👨‍💼Vendor Name" value={form.Vendor_Name} onChange={handleChange} /></div>
          <div><input name="Company" placeholder="🏢Company" value={form.Company} onChange={handleChange} /></div>
          <div><input name="e_mail" placeholder="✉️Email" value={form.e_mail} onChange={handleChange} /></div>
          <div><input name="Fax" placeholder="📠Fax" value={form.Fax} onChange={handleChange} /></div>
          <div><input name="Mobile" placeholder="📱 Mobile" value={form.Mobile} onChange={handleChange} /></div>
          <div><input name="telephone" placeholder="☎️Telephone" value={form.telephone} onChange={handleChange} /></div>
          <div><input name="location" placeholder="📍location" value={form.location} onChange={handleChange} /></div>
          <div><input name="place" placeholder="🗽place" value={form.place} onChange={handleChange} /></div>
          <div><input name="vat" placeholder="vat" value={form.vat} onChange={handleChange} /></div>  
        </div>
        
        
         <button type="submit">{editingId ? " ✔️Update" : "➕Save"}</button>
         <button type="submit">Close</button>
      </form>

       <h2>Vendor List</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Name</th>
            <th>Company</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {vendors.map((v) => (
            <tr key={v._id}>
              <td>{v.Vendor_Name}</td>
              <td>{v.Company}</td>
              <td>{v.e_mail}</td>
              <td>{v.Mobile}</td>
              <td>
                <button onClick={() => handleEdit(v)}>🖍Edit</button>
                <button onClick={() => handleDelete(v._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
