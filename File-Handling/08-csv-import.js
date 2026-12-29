const express = require("express");
const multer = require("multer");
const { parse }= require("csv-parse/sync");

const app = express();

const upload = multer({ storage : multer.memoryStorage() });

app.post("/import",upload.single("file"),(req,res)=>{
    if(!req.file){
        return res.status(400).json({ message:"Please upload a CSV file"});
    }

    const rows= parse(req.file.buffer,{
        columns:true,
        skip_empty_lines:true,
        trim:true
    } );

    res.json({
        count: rows.length,
        rows
    })
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});