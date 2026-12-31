const express= require("express");
const app= express();
app.use(express.json());

const users=[
    { id: 1, name: "Taufiq" },
    { id: 2, name: "Aman" },
];

app.get("/health",(req,res)=>{
    res.status(200).json({
    message: "API is working",
    });
});
app.get("/users/:id", (req,res)=>{
    const user=users.find((u)=>u.id===Number(req.params.id));
    if(!user){
        return res.status(404).json({
            message:"User not found"
        });
    }
    res.status(200).json(user);
});

app.post("/users",(req,res)=>{
    const newUser = { 
        id: users.length + 1, 
        name: req.body.name
    };
    users.push(newUser);
    res.status(201).json(newUser);
});

module.exports = app;