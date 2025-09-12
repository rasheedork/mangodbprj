import React, { useState } from "react";

import './App.css'
import Employee from "./Employee";
import EmployeeForm from "./EmployeeForm";
import Vendor from "./vendor";
import Customer from "./customer";
import Item from "./item";
import ItemGroup from "./ItemGroup";

function App() {
  const [activeForm, setActiveForm] = useState("employee"); // default is employee
  

  return (
    <>
      <div>
        <div style={{ padding: "5px" }}>
        <h3>E-Inventory Solution</h3>

        {/* Navigation Buttons */}
          <div style={{ marginBottom: "20px" }}>
            <button onClick={() => setActiveForm("employee")}>Employee</button>
            <button onClick={() => setActiveForm("vendor")}>Vendor</button>
            <button onClick={() => setActiveForm("customer")}>Customer</button>
            <button onClick={() => setActiveForm("item")}>Item</button>
            <button onClick={() => setActiveForm("itemgroup")}>Item Group</button>

          </div>

          {/* Show the selected form */}
          {activeForm === "employee" && <EmployeeForm />}
          {activeForm === "vendor" && <Vendor />}
          {activeForm === "customer" && <Customer />}
          {activeForm === "item" && <Item />} 
          {activeForm === "itemgroup" && <ItemGroup />}
        </div>
     </div>
    </>
  )
}

export default App

