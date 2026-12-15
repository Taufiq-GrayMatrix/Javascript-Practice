// Microtasks and macrotasks. 
console.log("Start");//syn  opt

setTimeout(()=>{
    console.log("Timer 1");//macro1
},0);

Promise.resolve().then(()=>{
    console.log("Promise 1");//micro 1

    setTimeout(()=>{
        console.log("Timer 2");//macro 2
    },0);
});

Promise.resolve().then(()=>{
    console.log("Promise 2");   //micro 2
});
console.log("End");//syn opt
