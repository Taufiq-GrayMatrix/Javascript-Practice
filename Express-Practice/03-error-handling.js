const express = require("express");
const app = express();

class AppError extends Error {          
  constructor(message, statusCode) {   
    super(message);                    
    this.statusCode = statusCode;
    this.isOperational = true;      
  }
}

app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    throw new AppError("id must be a number",400);                                   
  }

  res.json({ id });
});

app.get("/bug", (req, res) => {
  const user = undefined;
  res.json(user.name);
});

// Fake database: takes 100ms, like a real DB call
function findUserById(id){
  const users = [{ id: 1, name:"Taufiq" }];
  return new Promise ((resolve)=>{
    setTimeout(()=>resolve(users.find((u)=>u.id===id)),1000)
  });
}

app.get("/db-users/:id",async (req,res)=>{
  const user=await findUserById(Number(req.params.id));
  if(!user){
    throw new AppError("User Not found",404);
  }
  res.json(user);
});


app.use((err, req, res, next) => {                  
  console.error("Error:", err.message);             
  const statusCode = err.statusCode || 500;
  const message = err.isOperational ? err.message : "Something went wrong";
  res.status(statusCode).json({ message });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
