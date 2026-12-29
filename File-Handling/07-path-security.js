// const express = require("express");
// const path = require("path");

// const app = express();

// // The only folder users may download from
// const baseFolder = "C:/Users/User/OneDrive - Gray Matrix/Documents/Export-file";

// // UNSAFE version
// app.get("/unsafe/:name", (req, res) => {
//   const filePath = path.join(baseFolder, req.params.name);
//   res.download(filePath);
// });

// app.listen(3000, () => {
//   console.log("Server running on http://localhost:3000");
// });


const express = require("express");
const path = require("path");

const app = express();

const baseFolder = path.resolve(
  "C:/Users/User/OneDrive - Gray Matrix/Documents/Export-file"
);

app.get("/download/:name",(req,res)=>{
    const filePath =path.resolve(baseFolder,req.params.name);

    //Checks whether filePath starts with the allowed folder path.
    if(!filePath.startsWith(baseFolder + path.sep))
    {
        return res.status(400).json({
            message:"Invadil file path"
        });
    } 
    res.download(filePath);
});
app.listen(3000,()=>{
    console.log("Server running on http://localhost:3000")
})
    