// This Keyword
const employee={
    name:"Rahul",
    displayName:function()
    {
        console.log(this.name);
    }    
};
employee.displayName();

// Call Keyword
const employee1={
    name:"rahul",
    salary:76
};

const employee2={
    name:"Priya",
    salary:76
};

function displayName()
{
    console.log(this.name,this.salary);
}

displayName.call(employee1);
displayName.call(employee2);

function add(a, b) {
    console.log(this.name + ": " + (a + b));
}

// const employee = {
//     // name: "Rahul"
// };

// add.call(employee, 10, 20);

// const employee={
//     name:"Rahul"
// };
// function introduction(city,role)
// {
//     console.log(this.name + " Work's in " +city +" As "+role);
// };

// introduction.apply(employee,["Mumbai","BA"]);