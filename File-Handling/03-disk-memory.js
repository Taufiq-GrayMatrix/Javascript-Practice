const express=require("express");
const multer=require("multer");
const path=require("path");

const app=express();

// 1. Disk storage: want to save uploaded files on my computer.
const diskStorage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"C:/Users/User/OneDrive - Gray Matrix/Documents/Export-file/");
    },
    filename:(req,file,cb)=>{
        const ext=path.extname(file.originalname);
        cb(null,Date.now()+ext);
    },
});
const uploadDisk=multer({
    storage:diskStorage
})

// 2. Memory storage: nothing is saved
const uploadMemory = multer({
    storage:multer.memoryStorage()
});

app.post("/disk",uploadDisk.single("file"),(req,res)=>{
    res.json({
        savedAs:req.file.filename,path:req.file.path
    });
});

app.post("/memory",uploadMemory.single("file"),(req,res)=>{

    res.json({
        size:req.file.size,
        content: req.file.buffer.toString()
    });
});

app.listen(3000,()=>{
    console.log("Server running on http://localhost:3000");
});