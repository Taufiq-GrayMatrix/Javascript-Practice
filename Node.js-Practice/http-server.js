const http=require("http");
const { json } = require("stream/consumers");

const server=http.createServer((req,res)=>{
    if(req.url === "/notes" && req.method ==="GET"){
        res.writeHead(200,{
            "Content-type":"application/json"
        });
        res.end(JSON.stringify({
            success:true,
            message:"Note Fetched Succcessfull"
        }));
    }
    else if(req.url==="/notes" && req.method==="POST")
        {
            let body="";

            req.on("data",(chunk)=>{
                body += chunk;
            });
            
            req.on("end",()=>{
                const note=JSON.parse(body);

                console.log("Received Note:",note);

                res.writeHead(201,{
                    "Content-type":"application/json"
                });

                res.end(JSON.stringify({
                    success:true,
                    message:"Note received successfull",
                    data:note
                }));
            });
        }
    else{
        res.writeHead(404,{
            "Content-Type":"application/json"
        });

        res.end(JSON.stringify({
            success:false,
            message:"Route not found"
        }));
    }

    
});

server.listen(3000,()=>{
    console.log("Server running on port 3000");
});