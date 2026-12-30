const express = require("express");
const ExcelJS = require("exceljs");

const app= express();

const employees=[
    { id: 1, name: "Taufiq", department: "IT" },
    { id: 2, name: "Aman", department: "HR" },
    { id: 3, name: "Sara, Khan", department: "Finance" },
];

app.get("/export-excel",async(req,res)=>{
    const workbook= new ExcelJS.Workbook();
    const sheet=workbook.addWorksheet("Employees");

    sheet.columns=[
        { header: "ID", key: "id", width: 10 },
        { header: "Name", key: "name", width: 20 },
        { header: "Department", key: "department", width: 20 },
    ];
    
    sheet.addRows(employees);
    sheet.getRow(1).font = { bold: true};

    res.attachment("employees.xlsx");
    await workbook.xlsx.write(res);
    res.end();
});
app.listen(3000,()=>{
    console.log("Server running on http://localhost:3000");
})