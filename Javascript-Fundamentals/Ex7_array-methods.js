// Array Methods
const employee=[
    { name: "Rahul", salary: 20000 },
    { name: "Priya", salary: 30000 },
    { name: "Amit", salary: 15000 },
    { name: "Sneha", salary: 40000 }
];
// map:-
const names=employee.map(emp=>emp.name);
console.log(names);

// // Filter
const result=employee.filter(emp=>emp.salary>20000);
console.log(result);

// //Find
const result1=employee.find(emp=>emp.name==="Rahul");
console.log(result1);

const totalSalary=employee.reduce((total,emp)=>{
    return total+emp.salary;
},0);
console.log(totalSalary);

//Some
// const result=employee.some(emp=>emp.name==="Rahul");
// console.log(result);

// every
// const result=employee.every(emp=>emp.salary>10000);
// console.log(result);
