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
  try {
    const filePath = path.join(uploadsFolder, req.params.name);
    const data = await fs.promises.readFile(filePath);
    res.send(data);
  } catch (err) {
    if (err.code === "ENOENT") {
      return res.status(404).json({
        message: "File not found"
      });
    }

    res.status(500).json({
      message: "Internal server error"
    });
  }
});

// Good for big files: sends chunks
app.get("/stream/:name", async (req, res) => {
  const baseFolder = path.resolve(uploadsFolder);
  const filePath = path.resolve(baseFolder, req.params.name);

  const allowedTypes = [".pdf", ".csv"];
  const extension = path.extname(req.params.name).toLowerCase();

  // Path validation
  if (!filePath.startsWith(baseFolder + path.sep)) {
    return res.status(400).json({
      message: "Invalid file path"
    });
  }

  // File type validation
  if (!allowedTypes.includes(extension)) {
    return res.status(400).json({
      message: "File type not allowed"
    });
  }

  // Check whether file exists and get its details
  let stats;

  try {
    stats = await fs.promises.stat(filePath);
  } catch (err) {
    if (err.code === "ENOENT") {
      return res.status(404).json({
        message: "File not found"
      });
    }

    return res.status(500).json({
      message: "Internal server error"
    });
  }

  // File size validation
  if (stats.size > 2 * 1024 * 1024) {
    return res.status(400).json({
      message: "File size cannot exceed 2 MB"
    });
  }

  // Create read stream
  const stream = fs.createReadStream(filePath);

  // Handle stream errors
  stream.on("error", (err) => {
    console.log("Stream error:", err.code);

    if (!res.headersSent) {
      res.status(404).json({
        message: "File not found"
      });
    }
  });

  // Set response content type
  if (extension === ".csv") {
    res.type("text/plain");
  } else {
    res.type(extension);
  }

  // Send file in chunks
  stream.pipe(res);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
