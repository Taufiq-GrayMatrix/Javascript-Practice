// Callbacks:-A callback is a function passed as an argument to another function, 
// so it can be executed later.
// function getEmployee(callback)
// {
//     console.log("Expecting employee details...");

//     setTimeout(() => {
//         const emloyee={
//             name:"Rahul",
//             age:28
//         };
//         callback(emloyee)
//     }, 2000);
// }
// function displayEmployee(emloyee)
// {
//     console.log(emloyee.name);
//     console.log(emloyee.age);
// }
// getEmployee(displayEmployee);

// function getdata(dataID,getNextData)
// {
//     setTimeout(()=>{
//        console.log("data",dataID); 
//     },2000)
    
// };
// getdata(2,getdata);

// function getEmployee(callback)
// {
//     setTimeout(()=>{
//         const emloyee={
//             name:"Rahul",
//             age:26
//         };
//         callback(emloyee);
//     },2000);
// }

// function displayEmployee(emloyee)
// {
//     console.log(emloyee.name);
//     console.log(emloyee.age);
// }
// getEmployee(displayEmployee);

// function checkAttendance(callback)
// {
//     console.log("Checking attendence");

//     setTimeout(()=>{
//         const attendence={
//             employeeName:"Priya",
//             status:"Presemt"
//         };
//         callback(attendence);
//     },2000);
// }

// function displayEmployee(result)
// {
//     console.log("Employee:",result.employeeName);
//     console.log("Attendence",result.status);
// }

// checkAttendance(displayEmployee);


function  calculate(a,b, callback){
    const result=a+b;

    callback(result);
}

function displayResult(answer)
{
    console.log("Addition:",answer);
}
calculate(10,20,displayResult);
// Promises:-A Promise is an object that represents the future result of an asynchronous operation.
//     const employeePromise=new Promise((resolve,reject)=>{
    
//      const employee = {
//         name: "Rahul",
//         age: 23
//     };
//     resolve(employee);
    
// });

// employeePromise.then((employee) => {

//     console.log(employee.name);
//     console.log(employee.age);
// });

// const employeePromise = new Promise((resolve,reject)=>{
//     console.log("Fetching Employees...");
//     setTimeout(() => {
//         const employee={
//             name:"Rahul",
//             age:22
//         };
//         resolve(employee);
//     }, 7000);
// });

// employeePromise.then((employee)=>{
//     console.log("Employee received");
//     console.log(employee.name);
//     console.log(employee.age);
// });


// async/await
// function getEmployee(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(() => {
//             const emloyee={
//                 name:"Rahul",
//                 age:18
//             };
//             resolve(emloyee);
//         }, 2000);
//     });
// }

// async function displayEmployee() {
//     console.log("Fetching employee details");

//     const emloyee= await getEmployee();
//     console.log("Employee received");
//     console.log(emloyee.name);
// }
// displayEmployee();

// function checkAttendence()
// {
//     console.log("In checkattenddence");
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             const employee={
//                 attendence:"Present"
//             };
//             resolve(employee);
//         },2000)
//     });
// }

// async function showAttendence() {
//     console.log("Checking attendence");

//     const result= await checkAttendence();
//     console.log(result.attendence);
//     console.log("Check completed.");
// }

// showAttendence();
// console.log("Other work is running...");