const express = require("express");
const fs = require("fs");
const app = express();
const path = require("path");


// app.get("/stream", (req, res) => {
//     const filePath = "C:/Users/User/OneDrive - Gray Matrix/Documents/Kiro First Sign-In Guide.pdf";

//     const stream = fs.createReadStream(filePath);

//     res.setHeader("Content-Type", "application/pdf");

//     stream.pipe(res);
// });

// app.get("/read-file",(req,res)=>{
//     const filePath = "C:/Users/User/OneDrive - Gray Matrix/Documents/Export-file/1798454426914.txt";

//     const stream=fs.createReadStream(filePath);
//     res.setHeader("Content-Type","text/plain");
//     stream.pipe(res);
// })

// app.listen(3000, () => {
//     console.log("Server running on port 3000");
// });

const uploadsFolder = "C:/Users/User/OneDrive - Gray Matrix/Documents/Export-file";

// Bad for big files: loads everything into memory
app.get("/read-all/:name", async (req, res) => {
  const filePath = path.join(uploadsFolder, req.params.name);
  const data = await fs.promises.readFile(filePath);              
  res.send(data);
});


// Good for big files: sends chunks
app.get("/stream/:name", (req, res) => {
  const filePath = path.join(uploadsFolder, req.params.name);
  const stream = fs.createReadStream(filePath);                  

  stream.on("error", () => {                                      
    if (!res.headersSent) {
      res.status(404).json({ message: "File not found" });
    }
  });

  res.type(path.extname(filePath));                               // 4
  stream.pipe(res);                                               // 5
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
