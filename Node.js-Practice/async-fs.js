const fs=require("fs");

// fs.writeFileSync("employee.txt", "Name: Rahul");

// console.log("1. Start");

fs.readFile("employee.txt", "utf8", (error, data) => {
    if(error){
        console.log(error.message);
        return;
    }
    console.log("2. File Content:", data);
});

console.log("3. End");

console.log("1. Start");
fs.writeFile("employee.txt", "Name: Priya", (error) => {
    if (error) {
        console.log(error.message);
        return;
    }

    console.log("File written successfully");
});
console.log("3. End");

fs.appendFile("employee.txt", "\nDepartment: It", (error) => {
    if (error) {
        console.log(error.message);
        return;
    }
    console.log("Employee details updated");
});

// fs.unlink("employee.txt", (error)=>{
//     if(error){
//         console.log(error.message);
//         return;
//     }
//     console.log("File deleted successfully");
// })