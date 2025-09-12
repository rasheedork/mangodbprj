import React, { useState, useEffect } from "react";

export default function item() {
  const [form, setForm] = useState({
      I_number: "",
      I_code: "",
      I_NAME: "",
      Min_grp_code: "",
      CR_cost: "",
      Reorderleavel: "",
      O_Qty_1: "",
      S_Qty_1: "",
      P_Qty_1: "",
      T_Qty_1: "",
      S_price_1_h: "",
      S_price_1_r: "",
      P_R_Qty_1: "",
      S_R_Qty_1: "",
      Reorderleavel_1: "",
      Cost_PR_1: "",
      S_price_h: "",
      S_price_R: "",
      TRN_QTY: "",
      I_code_GP: "",
      loc_rate: "",
      TR_SL: "",
      Class_code: "",
      discount: "",
      VAT: "",
      on_line_pr: "",
      S_price_Branch: ""
     });
    const [item_master, setitem_master] = useState([]);
    const [editingId, setEditingId] = useState(null);
 // ====================Fetch item_master====================
  useEffect(() => {
    fetch("http://localhost:5000/item_master")
      .then(res => res.json())
      .then(data => setitem_master(data));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = editingId ? "PUT" : "POST";
    const url = editingId
      ? `http://localhost:5000/item_master/${editingId}`
      : "http://localhost:5000/item_master";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    //==================================================
    // Reset form
    setForm({I_number: "",I_code: "",I_NAME: "",Min_grp_code: "",CR_cost: "",Reorderleavel: "",O_Qty_1: "",S_Qty_1: "",P_Qty_1: "",T_Qty_1: "",S_price_1_h: "",S_price_1_r: "",P_R_Qty_1: "",S_R_Qty_1: "",Reorderleavel_1: "",Cost_PR_1: "",S_price_h: "",S_price_R: "",TRN_QTY: "",I_code_GP: "",loc_rate: "",TR_SL: "",Class_code: "",discount: "",VAT: "",on_line_pr: "",S_price_Branch: "" });
    setEditingId(null);
    //===========================================
    // Refresh list
    const updated = await fetch("http://localhost:5000/item_master").then(res => res.json());
    setitem_master(updated);
  };

  const handleEdit = (vendor) => {
    const { _id, ...rest } = vendor;
    setForm(rest);
    //setForm(vendor);
    setEditingId(vendor._id);
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/item_master/${id}`, { method: "DELETE" });
    setitem_master(item_master.filter((v) => v._id !== id));
  };
    // =============================================
   return (
     <div style={{ padding: "5px" }}>
       
       <h2>{editingId ? "Edit Vendor" : "Add Vendor"}</h2>
      <form onSubmit={handleSubmit}>        
        <div >
          <input name="v_code" placeholder="no-Code" value={form.v_code} onChange={handleChange} />
          <input name="Vendor_ID" placeholder="ERP/GP Code" value={form.Vendor_ID} onChange={handleChange} />
          <input name="Vendor_Name" placeholder="Vendor Name" value={form.Vendor_Name} onChange={handleChange} />
          <input name="Company" placeholder="Company" value={form.Company} onChange={handleChange} />
          <input name="e_mail" placeholder="Email" value={form.e_mail} onChange={handleChange} />
          <input name="Fax" placeholder="Fax" value={form.Fax} onChange={handleChange} />
          <input name="Mobile" placeholder="Mobile" value={form.Mobile} onChange={handleChange} />
          <input name="telephone" placeholder="Telephone" value={form.telephone} onChange={handleChange} />
          <input name="location" placeholder="location" value={form.location} onChange={handleChange} />
          <input name="place" placeholder="place" value={form.place} onChange={handleChange} />
          <input name="vat" placeholder="vat" value={form.vat} onChange={handleChange} />
  
        </div>
        
         <button type="submit">{editingId ? "Update" : "Save"}</button>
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
                <button onClick={() => handleEdit(v)}>Edit</button>
                <button onClick={() => handleDelete(v._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
   )
}
