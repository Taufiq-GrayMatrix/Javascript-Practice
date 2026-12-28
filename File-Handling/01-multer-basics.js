const express=require("express");
const multer=require("multer");

const app=express();

// const upload=multer({
//     dest: "C:/Users/User/OneDrive - Gray Matrix/Documents/Export-file/"
// });

// app.post("/upload",upload.single("file"), (req,res)=>{
//     // console.log(req.file);
//     res.json({
//         message:"File uploaded",
//         file:req.file  //Retrun's the uploaded file information.
//     });
// });

// app.listen(3000,()=>{
//     console.log("Server running on http://localhost:3000")
// });

const upload=multer({
    dest: "C:/Users/User/OneDrive - Gray Matrix/Documents/Export-file/",
    limits:{
        fileSize:2 * 1024 *1024
    },
    fileFilter:(req,file,cb)=>{
        if(file.mimetype==="application/pdf"){
            cb(null,true);
        }
        else{
            cb(new Error("Only PDF files are allowed"));
        }
    }
});

app.post("/upload",upload.single("file"),(req,res)=>{
    res.json({
        message: "File uploaded successfully",
        originalName: req.file.originalname,
        fileSize: req.file.size,
        mimeType: req.file.mimetype
    });
});

app.listen(3000,()=>{
    console.log("Server running on http://localhost:3000");
});




