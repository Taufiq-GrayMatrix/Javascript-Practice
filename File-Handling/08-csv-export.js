
const express = require("express");
const { stringify } = require("csv-stringify/sync");                

const app = express();

const employees = [                                                 
  { id: 1, name: "Taufiq", department: "IT" },
  { id: 2, name: "Aman", department: "HR" },
  { id: 3, name: "Sara, Khan", department: "Finance" },
];

app.get("/export", (req, res) => {
  const csv = stringify(employees, { header: true });              
  res.attachment("employees.csv");                                  
  res.send(csv);                                                    
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});