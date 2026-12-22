const express=require("express");
    const app=express();

app.get("/",(req,res)=>{
    res.send("Welcome to my Express server!");
});

app.get("/about",(req,res)=>{
    res.send("This is the About page");
});

app.get("/users/:id",(req,res)=>{
    res.send("User ID: "+req.params.id);
});

app.get("/users/:id/posts/:postId", (req,res)=>{
    res.send("User ID: " +req.params.id +
        "| Post ID : "+ req.params.postId
    );
});

app.listen(3000,()=>{
    console.log("Express server running on port 3000");
});
