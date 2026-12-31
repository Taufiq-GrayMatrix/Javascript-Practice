const express = require("express");
const multer = require("multer");
const { parse }= require("csv-parse/sync");

const app = express();

const upload = multer({ storage : multer.memoryStorage(),
    limits:{
        fileSize:2 * 1024 *1024
    },
    fileFilter:(req,file,cb)=>{
        if(file.mimetype==="text/csv"){
            cb(null,true);
        }
        else{
            cb(new Error("Only CSV file are allowed"));
        }
    }
 });

app.post("/import",upload.single("file"),(req,res)=>{
    if(!req.file){
        return res.status(400).json({ message:"Please upload a CSV file"});
    }

    const rows= parse(req.file.buffer,{
            columns:true,
            skip_empty_lines:true,
            trim:true
        });
    res.json({
        count: rows.length,
        rows
    })

});

app.use((err,req,res,next)=>{
    if(err.code==="LIMIT_FILE_SIZE"){
        return res.status(400).json({
            message:"File size cannot exceed 2 mb"
        });
    };

    if(err.message==="Only CSV file are allowed"){
        return res.status(400).json({
            message:err.message
        });
    };

    res.status(500).json({
        message:"Internal server error"
    });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});