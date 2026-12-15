// etch API:- sends the HTTP request and receives the response.
async function getEmployee() {
    const response=await fetch("https://jsonplaceholder.typicode.com/users/1");
    const result=await response.json();

    console.log(result);
}
getEmployee();

// AbortController:-We can use AbortController to cancel the ongoing Fetch request.
async function getEmployee() {
    const controller = new AbortController();

    setTimeout(()=>{
        controller.abort();
    },1000);

    try{
        const response = await  fetch("https://jsonplaceholder.typicode.com/users/1",{
            signal:controller.signal
        });

        const data=await response.json();
        console.log(data);
    }catch(error){
        console.log("Error:",error);
    }
}
getEmployee();
