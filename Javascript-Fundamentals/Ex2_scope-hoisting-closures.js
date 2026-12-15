// Global scope
const company="Gray Matrix";
function displayCompany()
{
    console.log(company);
}
displayCompany();
console.log(company);

// Functional scope
function employeeDetails(){
    const employeeName="Rahul";
    console.log(employeeName);
};

employeeDetails();
console.log(employeeName);

// Block Scope
if(true){
    let employeeName="Rahul";
    const salary =25000;

    console.log(employeeName);
    console.log(salary);
}
console.log(employeeName);

closure
function counter()
{
    let count=10;
    function displayCount()
    {
        console.log(count);
    }
    return displayCount;
}

const result=counter();
result();