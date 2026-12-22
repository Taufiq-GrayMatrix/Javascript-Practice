const express=require("express");
const { toLowerCase } = require("zod");
const app = express();

app.use(express.json());

const users=[
  { id: 1, name: "Taufiq" },
  { id: 2, name: "Aman" }
];

app.get("/",(req,res)=>{
  res.status(200).json({message:"Hello from Express"});
});

app.get("/about",(req,res)=>{
  res.send("This is the About page");
});

app.get("/users",(req,res)=>{
  res.json(users);
});

app.get("/health",(req,res)=>{
  res.status(200).json({status:"ok"});
});

app.post("/users",(req,res)=>{
  const newUser={
    id:users.length+1,
    name:req.body.name
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

app.get("/users/search", (req,res)=>{
  const name=(req.query.name);
  const result=users.filter((u)=> u.name.toLowerCase()===name.toLowerCase());
  if(result.length === 0){
    return res.status(404).json({message:"User not Found"})
  }
  res.json(result);
});

app.get("/users/:id", (req,res)=>{
  const id=Number(req.params.id);
  const user=users.find((u)=> u.id===id);

  if(!user){
    return res.status(404).json({message:"User not Found"});
  }
  res.json(user);
});



app.use((req,res)=>{
  res.status(404).json({ message:"Route not found"});
});

app.listen(3000,()=>{
  console.log("Server running on http://localhost:3000");
});
