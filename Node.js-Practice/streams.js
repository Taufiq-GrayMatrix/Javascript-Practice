const fs=require("fs");

const readableStream=fs.createReadStream("employee.txt",{
    encoding:"utf8"
});

readableStream.on("data",(chunk)=>{
    console.log("Recieved chunk:",chunk);
});

readableStream.on("end",()=>{
    console.log("File reading completed");
});

readableStream.on("error",(error)=>{
    console.log("Error:",error.message);
});