//Promise.all :-rejects if even one Promise fails.
const employee=Promise.resolve("Employee detailes received ");
const attendence=Promise.reject("Attendence received");
const salary=Promise.resolve("Salary recevied");

Promise.all([employee,attendence,salary])
    .then((result)=>{
    console.log(result);
}).catch((error)=>{
    console.error("Error",error);
});

// Promise.allSettled :-Waits for every Promise to finish, whether it succeeds or fails.
// const employee=Promise.resolve("Employee details received");
// const attendence=Promise.reject("Attendence not found");
// const salary= Promise.resolve("Salary received");

// Promise.allSettled([employee,attendence,salary]).then((result)=>{
//     console.log(result);
// }).catch((error)=>{
//     console.log(error);
// });

// Promise.race:-returns the result of whichever Promise settles first.
// const emloyee=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         reject("Employee Details not received");
//     },2000);
// });
// const attendence=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve("Attendence Received");
//     },1000);
// });
// Promise.race([emloyee,attendence]).then((result)=>{
//     console.log(result);
// }).catch((error)=>{
//     console.log(error);
// })

// Promise.any():-returns the first successfully fulfilled Promise.
// const employee=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         reject("Employeed details not found");
//     },7000);
// });
// const attendence=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve("Attendence received");
//     },2000);
// });
// const salary=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve("Salary received");
//     },1000);
// });
// Promise.any([employee,attendence,salary]).then((result)=>{
//     console.log(result);
// }).catch((error)=>{
//     console.log(error);
// })