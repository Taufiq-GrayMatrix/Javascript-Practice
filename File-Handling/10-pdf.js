const express= require("express");
const PDFDocument= require("pdfkit");

const app= express();

const employees=[
    { id:1, name:"Taufiq", department:"IT", salary: 50000 },
    { id:2, name:"Aman", department:"HR", salary: 45000 },
    { id:3, name:"Abhay", department:"MERN", salary: 12000 },
    { id:4, name:"Yug", department:"MERN", salary: 12000 },
];

app.get("/payslip/:id", (req,res)=>{
    const id=Number(req.params.id);
    const employee=employees.find((e)=>e.id===id);
    // console.log(employee);
    if(!employee){
        return res.status(404).json({
            message:"Employee not found"
        });
    }
    const doc = new PDFDocument();
    res.attachment(`payslip-${employee.name}.pdf`);
    doc.pipe(res);

    doc.fontSize(20).text("Payslip", { align: "center" });
    doc.moveDown();
    doc.fontSize(12).text(`Name:${employee.name}`);
    doc.text(`Department:${employee.department}`);
    doc.text(`Salary:${employee.salary}`);

    doc.end();
});
app.listen(3000,()=>{
    console.log("Server is running on http://localhost:3000");
});

