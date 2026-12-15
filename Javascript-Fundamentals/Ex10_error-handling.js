// Error handling
// Try-Catch
try{
    const employee=null;
    console.log(employee.name);
}catch(error)
{
    console.log("Something went wrong:",error.message);
}
console.log("Program continues....");

// finally
try{
    console.log("Fetching emloyees detail's");

    console.log(emplyee);
}catch(error){
    console.log(error.message);
}finally{
    console.log("Request Completed");
};

// Custom error
function getEmployee(employee) {

    if (!employee) {
        throw new Error("Employee does not exist");
    }

    return employee;
}

try {
    const result = getEmployee(null);
    console.log(result);

} catch (error) {
    console.log(error.message);
}

