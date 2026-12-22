const  fs=require("fs");

const writeStream=fs.createWriteStream("output.txt");

writeStream.write("Hello Node.js\n");
writeStream.write("Learning streams");

writeStream.end();

writeStream.on("finish", ()=>{
    console.log("File writing Completed");
});