// import  getEmployee  from "./employee.js";

// const employee= getEmployee();
// console.log(employee);

import { employees ,getAllEmployee,getEmployeeId } from "./employee.js";
import formatSalary,{calculationSalary} from "./salary.js";
console.log(getAllEmployee());
const employee=getEmployeeId(2);

console.log("Employee:",employee.name);
const salary = calculationSalary(30000);
console.log("Salary",formatSalary(salary));