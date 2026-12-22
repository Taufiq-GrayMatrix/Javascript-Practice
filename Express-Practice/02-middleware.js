
// Middleware
const express=require("express");
const app=express();

app.use((req,res,next)=>{
  console.log("Middleware 1: logger");
  next();
});

app.use((req,res,next)=>{
  console.log("Middleware 2: adding time");
  req.requestTime = new Date().toLocaleTimeString();
  next();
});

app.get("/",(req,res)=>{
 console.log("Route: /");
  res.send(`Home page, requested at ${req.requestTime}`);
});

app.get("/users",(req,res)=>{
  res.json([{id:1,name:"taufiq"}]);
});


//Custom middleware.
function checkAge(req,res,next){
  const age=Number(req.query.age);

  if(Number.isNaN(age)||age<18){
    return res.status(403).json({message:"You must be 18 or older"});
  }
  next();
}

app.get("/movie",checkAge,(req,res)=>{
  res.json({message:"Enjoy the movies!"});
});


app.listen(3000,()=>{
  console.log("Server running on http://localhost:3000");
});