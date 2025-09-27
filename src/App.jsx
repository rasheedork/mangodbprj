import React, { useState } from "react";

import './App.css'
import Employee from "./Employee";
import EmployeeForm from "./EmployeeForm";
import Vendor from "./vendor";
import Customer from "./customer";
import ItemGroup from "./ItemGroup";
import ItemMaster from "./Itemaster";

function App() {
  //const [activeForm, setActiveForm] = useState("employee"); // default is employee
  const [activeForm, setActiveForm] = useState("home"); // default is employee

  return (
    <>
      <div>
        <div style={{ padding: "5px" }}>
        <h3>E-Inventory Solution</h3>

        {/* Navigation Buttons */}
          <div style={{ marginBottom: "2px" }}>
            <button onClick={() => setActiveForm("App")}>🏠Home</button>
            <button onClick={() => setActiveForm("employee")}>👨‍💼Employee</button>
            <button onClick={() => setActiveForm("vendor")}>🏣Vendor</button>
            <button onClick={() => setActiveForm("customer")}>🎅🏼Customer</button>
            <button onClick={() => setActiveForm("ItemMaster")}>🛒Item</button>
            <button onClick={() => setActiveForm("itemgroup")}>🖇Item Group</button>

          </div>
        <div style={{ flex: 5 }}>
          {/* Show the selected form */}
            {activeForm === "app" && <app />}
          {activeForm === "employee" && <EmployeeForm />}
          {activeForm === "vendor" && <Vendor />}
          {activeForm === "customer" && <Customer />}
          {activeForm === "ItemMaster" && <ItemMaster />} 
          {activeForm === "itemgroup" && <ItemGroup />}
          </div>
        </div>
     </div>
    </>
  )
}

export default App

