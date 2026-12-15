//JSON.stringify()-Object to JSON String

// const employee={
//     name:"Rahul",
//     age:23
// };

// const jsonData=JSON.stringify(employee);
// console.log(jsonData);
// console.log(typeof jsonData);

// //JSON.parse() - Json string to object
// const orignalData=JSON.parse(jsonData);
// console.log(orignalData);
// console.log(typeof orignalData);

// // RegEx:-A Regular Expression is a pattern used to search, match, or validate text.
// const employeeID="12345";
// const pattern=/^[0-9]+$/;
// console.log(pattern.test(employeeID));


// const digitPattern = /^\d+$/;
// const wordPattern = /^\w+$/;

// console.log(digitPattern.test("12345"));
// console.log(wordPattern.test("Rahul123"));

// // Date and Intl basics:-JavaScript's Date object is used to work with dates and times.
// const currentDate=new Date();
// console.log(currentDate);
// console.log(currentDate.getFullYear());
// console.log(currentDate.getMonth());
// console.log(currentDate.getDate());
// console.log(currentDate.getHours());


// const JoinigDate=new Date("2026-12-09");
// const formattedDate=new Intl.DateTimeFormat("en-IN").format(JoinigDate);
// console.log(formattedDate);
// console.log(new Intl.DateTimeFormat("en-IN").format(JoinigDate));
// console.log(new Intl.DateTimeFormat("en-US").format(JoinigDate));

const salary=30000;

const formattedSalary=new Intl.NumberFormat("en-IN",{
    style:"currency",
    currency:"INR"
}).format(salary);
console.log(formattedSalary);