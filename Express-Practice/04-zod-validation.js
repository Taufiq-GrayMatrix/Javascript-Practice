// const express= require("express");
// const { z }= require("zod");
// const app=express();

// app.use(express.json());

// const userSchema=z.object({
//     name: z.string().min(3, "Name must be at least 3 characters"),
//     age: z.number().min(18, "Avge must be 18 or more"),
// });

// app.post("/users",(req,res)=>{
//     const result = userSchema.safeParse(req.body);

//     if(!result.success){
//         return res.status(400).json({
//             errors: result.error.issues.map((issue)=>issue.message),
//         });
//     }

//     res.status(201).json(result.data);
// });

// app.listen(3000,() => {
//     console.log("Server running on http://localhost:3000")
// })


// Diffecult one
const express= require("express");
const { z }= require("zod");
const app=express();

app.use(express.json());

const userSchema=z.object({
    name: z.string().trim().min(3, "Name must be at least 3 characters").max(20, "Name cannot exceed 20 characters"),
    email: z.email("Must be a valid email"),
    password: z.string().min(8, "Password must be at least 8 characters"),    age: z.int("Age must be a whole number").min(18, "Age must be 18 or more").optional(), 
    // role:z.enum(["user","admin"]).default("user")
});

app.post("/register",(req,res)=>{
    const result = userSchema.safeParse(req.body);

    if(!result.success){
        return res.status(400).json({
            errors: result.error.issues.map((issue)=>issue.message),
        });
    }

    res.status(201).json(result.data);
});

app.listen(3000,() => {
    console.log("Server running on http://localhost:3000")
})