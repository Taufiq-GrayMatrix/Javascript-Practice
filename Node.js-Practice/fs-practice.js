const fs=require("fs");
fs.writeFileSync("employee.txt","Name:Rahul");
// console.log("File created successfully");
console.log(process.cwd());

// fs.writeFileSync("C:\Users\OneDrive - Gray Matrix\Desktop\employee.txt","Name:Rahul");
console.log("File created successfully");


const data = fs.readFileSync("employee.txt", "utf8");
console.log("File Content:", data); 

fs.appendFileSync("employee.txt", "\nDepartment:IT");
const updatedData= fs.readFileSync("employee.txt", "utf8");
console.log("Updated File Content:", updatedData);

fs.unlinkSync("employee.txt");
console.log("File deleted successfully");x