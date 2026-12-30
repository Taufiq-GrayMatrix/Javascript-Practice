const express= require("express");
const app= express();
app.use(express.json());

const users=[
    { id: 1, name: "Taufiq" },
    { id: 2, name: "Aman" },
]

app.get("/health",(req,res)=>{
    res.status(200).json({
    message: "API is working",
    });
});



module.exports = app;