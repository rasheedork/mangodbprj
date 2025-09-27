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
    S_price_Branch: "",
    Reorderleavel: "",
    Cost_PR_1: "",
  });

  const [selectedItemgroup, setSelectedItemgroup] = useState("");
  const [itemsgroup, setItemsgroup] = useState([]);
  const [itemMaster, setItemMaster] = useState([]);
  const [editingId, setEditingId] = useState(null);
  

  // ==================== Fetch item_master ====================
  useEffect(() => {
    fetch("http://localhost:5000/item_master")
      .then((res) => res.json())
      .then((data) => setItemMaster(data));
  }, []);

  // ==================== Fetch item_group ====================
  useEffect(() => {
    fetch("http://localhost:5000/item-groups")
      .then((res) => res.json())
      .then((data) => setItemsgroup(data));
  }, []);

  // ==================== Handle form changes ====================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ==================== Clear form ====================
  const handleClear = () => {
    setForm({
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
      S_price_Branch: "",
      Reorderleavel: "",
      Cost_PR_1: "",
    });
    setEditingId(null);
    setSelectedItemgroup("");
  };

  // ==================== Save / Update ====================
  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = editingId ? "PUT" : "POST";
    const url = editingId
      ? `http://localhost:5000/item_master/${editingId}`
      : "http://localhost:5000/item_master";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, Min_grp_code: selectedItemgroup }),
    });

    // Refresh list
    const updated = await fetch("http://localhost:5000/item_master").then((res) =>
      res.json()
    );
    setItemMaster(updated);

    handleClear(); // ✅ reset form after save/update
  };

  // ==================== Edit ====================
  const handleEdit = (item) => {
    const { _id, ...rest } = item;
    setForm(rest);
    setSelectedItemgroup(item.Min_grp_code);
    setEditingId(item._id);
  };

  // ==================== Delete ====================
  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/item_master/${id}`, { method: "DELETE" });
    setItemMaster(itemMaster.filter((v) => v._id !== id));
  };

  // ==================== Close ====================
  const handleClose = () => {
   // navigate("/"); // go to home page
  };

  // ==================== UI ====================
  return (
    <div style={{ padding: "5px" }}>
      <h2>{editingId ? "Edit Item" : "Add Item"}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            name="I_number"
            placeholder="No-Code"
            value={form.I_number}
            onChange={handleChange}
          />
          <input
            name="I_code"
            placeholder="ERP/GP Code"
            value={form.I_code}
            onChange={handleChange}
          />
          <input
            name="I_NAME"
            placeholder="Item Name"
            value={form.I_NAME}
            onChange={handleChange}
          />

          <select
            id="Min_grp_code"
            name="Min_grp_code"
            value={selectedItemgroup}
            onChange={(e) => setSelectedItemgroup(e.target.value)}
          >
            <option value="">-- Select Item group --</option>
            {itemsgroup.map((ig) => (
              <option key={ig._id} value={ig.GROUP_CODE}>
                {ig.GROUP_CODE} - {ig.GROUP_NAME}
              </option>
            ))}
          </select>

          <input
            name="CR_cost"
            placeholder="Cost"
            value={form.CR_cost}
            onChange={handleChange}
          />
          <input
            name="on_line_pr"
            placeholder="Online Price"
            value={form.on_line_pr}
            onChange={handleChange}
          />
          <input
            name="S_price_Branch"
            placeholder="Price Branch"
            value={form.S_price_Branch}
            onChange={handleChange}
          />
          <input
            name="Cost_PR_1"
            placeholder="Cost_PR_1"
            value={form.Cost_PR_1}
            onChange={handleChange}
          />
          <input
            name="S_price_h"
            placeholder="Price WH"
            value={form.S_price_h}
            onChange={handleChange}
          />
          <input
            name="S_price_R"
            placeholder="Price Salesman"
            value={form.S_price_R}
            onChange={handleChange}
          />
          <input
            name="loc_rate"
            placeholder="Lock Price"
            value={form.loc_rate}
            onChange={handleChange}
          />
          <input
            name="VAT"
            placeholder="VAT"
            value={form.VAT}
            onChange={handleChange}
          />
          <input
            name="Reorderleavel"
            placeholder="Reorder Level"
            value={form.Reorderleavel}
            onChange={handleChange}
          />
        </div>

        <button type="submit">{editingId ? "Update" : "Save"}</button>
        <button type="button" onClick={handleClear}>
          Clear
        </button>
        <button type="button" onClick={handleClose}>
          Close
        </button>
      </form>

      <h2>Item List</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Group</th>
            <th>Cost</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {itemMaster.map((it) => (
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
  );
}
