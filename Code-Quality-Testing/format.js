function checkingVoting(age) {
    try{
        if(typeof age !=="number" || !Number.isFinite(age)||age<0)
            {
                throw new Error("Enter a valid number");
            }
        if(age>=18){
            console.log("Eligible");
        }
        else{
            console.log("NOT Eligible");
        }
    }catch(error)
    {
       console.log(error.message);
    }
}

checkingVoting(25);
checkingVoting(16);
checkingVoting(-1);
checkingVoting("hello");
checkingVoting(NaN);