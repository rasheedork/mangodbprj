import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { MongoClient, ServerApiVersion , ObjectId  } from "mongodb";

const app = express();
//const port = 5000;
const port = process.env.PORT || 5000;

app.use(cors());
//app.use(json());
app.use(bodyParser.json());
const uri = "mongodb+srv://rasheedork_db_user:WehE5lhAFGjq02BA@e-inventory-solution.rsw7csf.mongodb.net/?retryWrites=true&w=majority";
const client = new MongoClient(uri, {
  serverApi: { version: ServerApiVersion.v1, strict: true, deprecationErrors: true }
});

let employeeCollection;
let vendorCollection;
let itemGroupCollection = null
let item_masterCollection=null
let Customer_masterCollection=null

// Test connection
async function connectDB() {
  try {
    await client.connect();
      //employeeCollection = client.db("E-Inventory-Solution").collection("Employee");
      //await client.connect();
     const db = client.db("E-Inventory-Solution");
      employeeCollection = db.collection("WS.Employee");
      vendorCollection = db.collection("Vendor");
      item_masterCollection = db.collection("item_master");
      itemGroupCollection = db.collection("Item_Group");// as table  name
      Customer_masterCollection= db.collection("customer_master");
      console.log("✅ Connected to MongoDB!");
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err);
    //console.error(err);
  }
}

connectDB();

// API route to get all employees

// ----------------- API Routes -----------------

// GET all employees
app.get("/employee", async (req, res) => {
  try {
    const employees = await employeeCollection.find({}).toArray();
    res.json(employees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST - Add new employee
app.post("/employee", async (req, res) => {
  try {
    const result = await employeeCollection.insertOne(req.body);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT - Update employee by ID
app.put("/employee/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const result = await employeeCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: req.body }
    );
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE - Remove employee by ID
app.delete("/employee/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const result = await employeeCollection.deleteOne({ _id: new ObjectId(id) });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================== VENDOR CRUD API ==================
// GET all vendors
app.get("/vendors", async (req, res) => {
  try {
    const vendors = await vendorCollection.find({}).toArray();
    res.json(vendors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new vendor
app.post("/vendors", async (req, res) => {
  try {
   // const vendor = req.body;
    //const result = await client.db("E-Inventory-Solution").collection("Vendor").insertOne(vendor);
const result = await vendorCollection.insertOne(req.body);
    res.json({ success: true, insertedId: result.insertedId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update vendor by ID
app.put("/vendors/:id", async (req, res) => {
  try {
    const id = req.params.id;
    //const updateData = req.body;
    //const result = await client.db("E-Inventory-Solution").collection("Vendor").updateOne(
	  const result = await vendorCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: req.body }
    );
    res.json(result);
    res.json({ success: true, modifiedCount: result.modifiedCount });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE vendor by ID
app.delete("/vendors/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const result = await client.db("E-Inventory-Solution").collection("Vendor").deleteOne({ _id: new ObjectId(id) });
    res.json({ success: true, deletedCount: result.deletedCount });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// ---------------- Customer_master CRUD ------------------
// GET all Customer_master
app.get("/customer_master", async (req, res) => {
  try {
    const Customermaster = await Customer_masterCollection.find({}).toArray();
    res.json(Customermaster);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// POST new Customer_master
app.post("/customer_master", async (req, res) => {
  try {
   // const vendor = req.body;
    //const result = await client.db("E-Inventory-Solution").collection("Customer").insertOne(vendor);
const result = await Customer_masterCollection.insertOne(req.body);
    res.json({ success: true, insertedId: result.insertedId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// PUT update Customer_master
app.put("/customer_master/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const result = await Customer_masterCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: req.body }
    );
    res.json({ success: true, modifiedCount: result.modifiedCount });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
//=====================xxx==================================
// ---------------- item_master CRUD ------------------

// GET all item_master
app.get("/item_master", async (req, res) => {
  try {
    const itemmaster = await item_masterCollection.find({}).toArray();
    res.json(itemmaster);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// POST new item_master
app.post("/item_master", async (req, res) => {
  try {
   // const vendor = req.body;
    //const result = await client.db("E-Inventory-Solution").collection("Vendor").insertOne(vendor);
const result = await item_masterCollection.insertOne(req.body);
    res.json({ success: true, insertedId: result.insertedId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// PUT update item_master
app.put("/item_master/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const result = await item_masterCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: req.body }
    );
    res.json({ success: true, modifiedCount: result.modifiedCount });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// ---------------- ITEM_GROUP CRUD ------------------

// GET all item groups
app.get("/item-groups", async (req, res) => {
  try {
    const items = await itemGroupCollection.find({}).toArray();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new item group
app.post("/item-groups", async (req, res) => {
  try {
    const result = await itemGroupCollection.insertOne(req.body);
    res.json({ success: true, insertedId: result.insertedId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update item group
app.put("/item-groups/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const result = await itemGroupCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: req.body }
    );
    res.json({ success: true, modifiedCount: result.modifiedCount });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE item group
app.delete("/item-groups/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const result = await itemGroupCollection.deleteOne({ _id: new ObjectId(id) });
    res.json({ success: true, deletedCount: result.deletedCount });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
//============================

app.get("/", (req, res) => {
  res.redirect("/employee");
});
app.get("/", (req, res) => {
  res.send("Welcome to E-Inventory Solution API 123 server");
});
//============================
// ----------------- Start Server -----------------
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
