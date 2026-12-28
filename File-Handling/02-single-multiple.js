const express=require("express");
const multer= require("multer");

const app=express();
const upload=multer({
    dest:"C:/Users/User/OneDrive - Gray Matrix/Documents/Export-file/"
});

// app.post("/upload-one",upload.single("file"),(req,res)=>{
//     res.json({
//         name:req.file.originalname    
//     });
// });

// app.post("/upload-many",upload.array("files",5),(req,res)=>{
//     const names=req.files.map((f)=>f.originalname);
//     res.json({
//         count: req.files.length,
//         names
//     });
// });

// app.listen(3000,()=>{
//     console.log("Server running on http://localhost:3000");
// });

// app.post("/employees/upload-one",upload.single("document"),(req,res)=>{
//     if(!req.file)
//     {
//         return res.status(400).json({
//             message: "Please upload a document"
//         });
//     }
//     res.json({
//         message: "Document uploaded successfully",
//         name:req.file.originalname,
//         fileSize:req.file.size,
//         mime:req.file.mimetype
//         });  
// });

app.post("/employees/upload-many", upload.array("documents", 3), (req, res) => {

    if (!req.files || req.files.length === 0) {
        return res.status(400).json({
            message: "Please upload at least one document"
        });
    }
    const count = req.files.length;
    const name = req.files.map((f) => f.originalname);

    res.json({
        count,
        name
    });
});



app.listen(3000,()=>{
    console.log("Server running on http://localhost:3000");
});
