    const express= require("express");
    const multer=require("multer");

    const app=express();

    const upload= multer({
        dest:"C:/Users/User/OneDrive - Gray Matrix/Documents/Export-file/",
        limits:{
            fileSize:2*1024*1024
        },
        fileFilter:(req,file,cb)=>{
            const allowed=["image/jpeg","image/png"];
            if(allowed.includes(file.mimetype)){
                cb(null,true);
            }
            else{
                const err=new Error("Only JPG and PNG images are allowed");
                err.statusCode=400;
                cb(err);
            }
        },
    });

    app.post("/avatar",upload.single("avatar"),(req,res)=>{
        if(!req.file){
            return res.status(400).json({
                message:"Please upload a file"
            });
        }
        res.json({
            message:"Uploaded",
            size:req.file.size
        });
    });

    app.use((err,req,res,next)=>{
       let status=err.statusCode || 500;
       let message=err.message;

       if(err.code === "LIMIT_FILE_SIZE")
        {
            status=400;
            message="File is too large. Maximum is 2 MB"
        }
        res.status(status).json({message});
    });

app.listen(3000, () => {
console.log("Server running on http://localhost:3000");
});