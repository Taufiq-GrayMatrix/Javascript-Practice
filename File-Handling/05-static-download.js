const e = require("express");
const express=require("express");
const path=require("path");

const app=express();

const uploadsFolder=path.join(__dirname,"uploads");

app.use("/files",express.static(uploadsFolder));

app.get("/download/:name",(req,res)=>{
    const filePath=path.join(uploadsFolder,req.params.name);

    res.download(filePath,(err)=>{
        if(err && !res.headersSent){
            res.status(404).json({
                message:"File not found"
            });
        }
    });
});

app.listen(3000,()=>{
    console.log("Server is running on http://localhost:3000");
});