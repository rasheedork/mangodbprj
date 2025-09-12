import React, { useState, useEffect } from "react";

export default function ItemGroup() {
  const [form, setForm] = useState({
    GROUP_CODE: "",
    GROUP_NAME: "",
    G_detail: ""
  });
  const [items, setItems] = useState([]);
  const [editingId, setEditingId] = useState(null);

  // Fetch item groups
  useEffect(() => {
    fetch("http://localhost:5000/item-groups")
      .then(res => res.json())
      .then(data => setItems(data));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = editingId ? "PUT" : "POST";
    const url = editingId
      ? `http://localhost:5000/item-groups/${editingId}`
      : "http://localhost:5000/item-groups";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    // Reset form
    setForm({ GROUP_CODE: "", GROUP_NAME: "", G_detail: "" });
    setEditingId(null);

    // Refresh list
    const updated = await fetch("http://localhost:5000/item-groups").then(res => res.json());
    setItems(updated);
  };

  const handleEdit = (item) => {
    const { _id, ...rest } = item;
    setForm(rest);
    //setForm(item);
    setEditingId(item._id);
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/item-groups/${id}`, { method: "DELETE" });
    setItems(items.filter((i) => i._id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>{editingId ? "Edit Item Group" : "Add Item Group"}</h2>
          <form onSubmit={handleSubmit}>
        {Object.keys(form).map((key) => (
          <div key={key}>
            <input
              type="text"
              name={key}
              placeholder={key}
              value={form[key]}
              onChange={handleChange}
              required={key === "GROUP_NAME"} // make name required
            />
          </div>
        ))}

      
        <button type="submit">{editingId ? "Update" : "Save"}</button>
      </form>

      <h2>Item Groups List</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Detail</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((i) => (
            <tr key={i._id}>
              <td>{i.GROUP_CODE}</td>
              <td>{i.GROUP_NAME}</td>
              <td>{i.G_detail}</td>
              <td>
                <button onClick={() => handleEdit(i)}>Edit</button>
                <button onClick={() => handleDelete(i._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
