// Error handling with async/await
function getEmployee(){
    return new Promise((resolved,reject)=>{
        reject("Server error:Unable to fetch emloyees");
    });
}
async function showEmployee() {
    try{
        const result=await getEmployee();
        console.log(result);
    }
    catch(error){
        console.log("Error:",error);
    }
}
showEmployee();

// Retries:-If an operation fails, we try executing it again.
function getEmployee()
{
    return new Promise((resolve,reject)=>{
        const success=Math.random()>0.5;

        if(success){
            resolve("Employee details received");
        }else{
            reject("Server Error");
        }
    });
}

async function showEmployee() {
    for(let attempt=1;attempt<=3;attempt++){
        try{
            console.log("Attempt",attempt);
            const result=await getEmployee();
            console.log(result);
            return;
        }
        catch(error){
            console.log(error);
        }
    }
    console.log("Failed after 3 attempts");
}
showEmployee();

// Timeouts:-A timeout puts a time limit on how long we wait for an operation.
function getEmployee(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("Employee details received");
        },5000);
    });
}
async function showEmployee() {
    try{
        const result=await Promise.race([getEmployee(),
            new Promise((resolve,reject)=>{
                setTimeout(()=>{
                    reject("Requested time out");
                },3000);
            })
        ]);
        console.log(result);
    }catch(error){
        console.log("Error",error);
    }
}
showEmployee();