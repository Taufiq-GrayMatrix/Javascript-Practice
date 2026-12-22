const express=require("express");
const app=express();

//Custom error classes
class AppError extends Error {             
  constructor(message, statusCode) {      
    super(message);                       
    this.statusCode = statusCode;         
    this.isOperational = true;            
  }
}

app.get("/users/:id",(req,res)=>{
  const id=Number(req.params.id);
  if(Number.isNaN(id)){
      throw new AppError("id must be a number", 400);
  }
  res.json({ id });
});

app.get("/bug",(req,res)=>{
  const user=undefined;
  res.json(user.name);
});

app.use((err, req, res, next) => {
  console.error("Error:", err.message);

  const statusCode = err.statusCode || 500;
  const message = err.isOperational ? err.message : "Something went wrong";

  res.status(statusCode).json({ message });
});

app.listen(3000,()=>{
  console.log("server running on http://localhost:3000");
});