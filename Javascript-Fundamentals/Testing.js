function checkingVoting(age) {
    try{
        if(typeof age !=="number" || !Number.isFinite(age)||age<0||age>120 || !Number.isInteger(age))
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
checkingVoting(250);
checkingVoting(17.9);


