import express from "express";
import cors from "cors";
import { json } from "body-parser";
//import { MongoClient, ServerApiVersion } from "mongodb";
import { MongoClient, ServerApiVersion, ObjectId } from "mongodb";
const app = express();
const port = 5000;

app.use(cors());
app.use(json());

const uri = "mongodb+srv://rasheedork_db_user:WehE5lhAFGjq02BA@WS.rsw7csf.mongodb.net/?retryWrites=true&w=majority";
const client = new MongoClient(uri, {
  serverApi: { version: ServerApiVersion.v1, strict: true, deprecationErrors: true }
});

// Test connection
async function connectDB() {
  try {
    await client.connect();
   // client collections= await client.addListener("WS").collections()
   // collections.foreach(collection)=>console.log(collection.s.namespace.collection)
    console.log("Connected to MongoDB!");
  } catch (err) {
    console.error(err);
  }
}
connectDB();

// API route to get all employees
// ----------------- API Routes -----------------

// GET all employees
    const employeeCollection = client.db("E-Inventory-Solution").collection("Employee");

app.get("./employees", async (req, res) => {
  try {

    const employees = await employeeCollection.find({}).toArray();
    res.json(employees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST - Add new employee
app.post("./employees", async (req, res) => {
  try {
    const result = await employeeCollection.insertOne(req.body);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT - Update employee by ID
app.put("/employees/:id", async (req, res) => {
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
app.delete("/employees/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const result = await employeeCollection.deleteOne({ _id: new ObjectId(id) });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// GET all vendors
app.get("./vendors", async (req, res) => {
  try {
    const vendors = await client.db("E-Inventory-Solution").collection("Vendor").find({}).toArray();
    res.json(vendors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/", (req, res) => {
  res.send("Welcome to E-Inventory Solution API");
});
app.get("/", (req, res) => {
  res.redirect("/employees");
});
// ----------------- Start Server -----------------
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
