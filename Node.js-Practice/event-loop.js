console.log("start");

setTimeout(()=>{
    console.log("Timeout");
},0);

setImmediate(()=>{
    console.log("Immediate");
});

console.log("End");

console.log(process.version);
console.log(process.platform);
console.log(process.cwd());

const port = process.env.port || 5000;
console.log([port]);

const DB_URL= process.env.MONGO_URI;