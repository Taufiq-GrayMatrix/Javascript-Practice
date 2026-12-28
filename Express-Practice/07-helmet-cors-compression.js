// const express= require("express");
// const helmet=require("helmet");
// const cors= require("cors");
// const compression = require("compression");

// const app=express();
// app.use(helmet());
// app.use(compression()); 
                              
// app.get("/big", (req,res)=>{
//     const products=[];
//     for(let i=1;i<=2000;i++){
//         products.push({ id: 1,name:"Product "+i, description: "A long repeated description" })
//     }
//     res.json(products);
// });

// app.use(cors({
//     origin: ["http://localhost:5173"],
// }));
         
// app.get("/",(req,res)=>{
//     res.json({message: "Hello from Express"});
// });

// app.listen(3000,()=>{
//    console.log("Server running in http://localhost:3000");
// });


const express=require("express");
const helmet=require("helmet");
const cors=require("cors");
const compression=require("compression");
const { he } = require("zod/v4/locales");


const app=express();

app.use(helmet());
app.use(cors({
    origin:"http://localhost:5173"
}));

app.use(compression());

app.get("/",(req,res)=>{
    res.json({
        message:"Express middleware practice",
        status:"Serber"
    });
});

app.get("/users", (req, res) => {
    const users = Array.from({ length: 1000 }, (_, i) => ({
        id: i + 1,
        name: `User ${i + 1}`,
        email: `user${i + 1}@example.com`
    }));

    res.json(users);
});

// 404 handler
app.use((req,res)=>{
    res.status(404).json({
        message:"Route not found"
    });
});

//Start server
app.listen(3000,()=>{
    console.log("Server running on http://localhost:3000");
})