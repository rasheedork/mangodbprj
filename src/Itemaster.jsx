import React, { useState, useEffect } from "react";

export default function ItemMaster() {
  const [form, setForm] = useState({
    I_number: "",
    I_code: "",
    I_NAME: "",
    Min_grp_code: "",
    CR_cost: "",
    S_price_h: "",
    S_price_R: "",
    loc_rate: "",
    VAT: "",
    on_line_pr: "",
    S_price_Branch: ""
   });
    const [ItemMaster, setItemMaster] = useState([]);
    const [editingId, setEditingId] = useState(null);
   // ====================Fetch item_master====================
    useEffect(() => {
      fetch("http://localhost:5000/item_master")
        .then(res => res.json())
        .then(data => setItemMaster(data));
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
    setForm({I_number: "",I_code: "",I_NAME: "",Min_grp_code: "",CR_cost: "",Reorderleavel: "", S_price_h: "",S_price_R: "", loc_rate: "",TR_SL: "", VAT: "",on_line_pr: "",S_price_Branch: "" });
    setEditingId(null);
    //===========================================
    // Refresh list
    const updated = await fetch("http://localhost:5000/item_master").then(res => res.json());
    setItemMaster(updated);
  };

  const handleEdit = (ItemMaster) => {
    const { _id, ...rest } = ItemMaster;
    setForm(rest);
    //setForm(ItemMaster);
    setEditingId(ItemMaster._id);
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/item_master/${id}`, { method: "DELETE" });
    setItemMaster(ItemMaster.filter((v) => v._id !== id));
  };
    // =============================================
   return (
     <div style={{ padding: "5px" }}>
       
       <h2>{editingId ? "Edit item" : "Add item"}</h2>
      <form onSubmit={handleSubmit}>        
        <div >
          <div><input name="I_number" placeholder="no-Code" value={form.I_number} onChange={handleChange} /></div>
          <div><input name="I_code" placeholder="ERP/GP Code" value={form.I_code} onChange={handleChange} /></div>
          <div><input name="I_NAME" placeholder="item Name" value={form.I_NAME} onChange={handleChange} /></div>
          <input name="Min_grp_code" placeholder="item Group" value={form.Min_grp_code} onChange={handleChange} />
          <input name="CR_cost" placeholder="cost" value={form.CR_cost} onChange={handleChange} />
          <input name="on_line_pr" placeholder="on_line_pr" value={form.on_line_pr} onChange={handleChange} />
          <input name="S_price_Branch" placeholder="price Branch" value={form.S_price_Branch} onChange={handleChange} />
          <input name="Cost_PR_1" placeholder="Cost_PR_1" value={form.Cost_PR_1} onChange={handleChange} />
          <input name="S_price_h" placeholder="price WH" value={form.S_price_h} onChange={handleChange} />
          <input name="S_price_R" placeholder="price_sales man" value={form.S_price_R} onChange={handleChange} />
          <input name="loc_rate" placeholder="lock Price" value={form.loc_rate} onChange={handleChange} />
          <input name="VAT" placeholder="VAT" value={form.VAT} onChange={handleChange} />
          <input name="Reorderleavel" placeholder="Reorderleavel" value={form.Reorderleavel} onChange={handleChange} />
 

        </div>
        
         <button type="submit">{editingId ? "Update" : "Save"}</button>
         <button type="submit">Close</button>
      </form>

       <h2>item List</h2>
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
          {ItemMaster.map((it) => (
            <tr key={it._id}>
              <td>{it.I_code}</td>
              <td>{it.I_NAME}</td>
              <td>{it.Min_grp_code}</td>
              <td>{it.CR_cost}</td>
              <td>
                <button onClick={() => handleEdit(it)}>Edit</button>
                <button onClick={() => handleDelete(it._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
   )
}
