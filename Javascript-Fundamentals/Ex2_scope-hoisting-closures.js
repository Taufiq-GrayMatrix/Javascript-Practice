// Global scope
// const company="Gray Matrix";
// function displayCompany()
// {
//     console.log(company);
// }
// displayCompany();
// console.log(company);

// Functional scope
// function employeeDetails(){
//     const employeeName="Rahul";
//     console.log(employeeName);
// };

// employeeDetails();
// console.log(employeeName);

// Block Scope
// if(true){
//     let employeeName="Rahul";
//     const salary =25000;

//     console.log(employeeName);
//     console.log(salary);
// }
// console.log(employeeName);

// closure
// function outerFunction(){
//     const empName="Rahul";

//     function innerFunction(){
//         console.log(empName);
//     }

//     return innerFunction;
// }

// const result=outerFunction();
// result();

// function outerSalary()
// {
//     let salary=5000;
//     function increaseSalary(){
//         salary=salary +5000;
//         return salary;
//     };
//     return increaseSalary;
// }

// const result1=outerSalary();
// const result2=outerSalary();

// console.log(result1());
// console.log(result1());
// console.log(result2());