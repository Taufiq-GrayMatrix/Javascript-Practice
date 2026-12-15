// Event loop and execution flow
function processTask()
{
    console.log("2. Processes employee task");

    setTimeout(()=>{
        console.log("5. Task completed");
    });

    console.log("3. Task is still pending");
}

console.log("1. Start");
processTask();
console.log("4. Manager is doing other work");