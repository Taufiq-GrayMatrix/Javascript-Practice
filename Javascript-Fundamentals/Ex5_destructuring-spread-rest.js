// Destructuring
const employee={
    name:"Rahul",
    age:25,
    role:"Developer"
};
console.log(employee);
const {name,age,role}=employee
console.log(employee);
console.log(name);
console.log(age);
console.log(role);

// const employee=["Rahul","Priya","Amit"];
// console.log(employee);
// const [first,second,third]=employee;
// console.log(employee);
// console.log(first);
// console.log(second);
// console.log(third);

// Spread operator
const employee1={
    name:"Rahul",
    age:26,
};
const people=["Rahul","Ajay","Prakash"];
const people1=[...people,
    "Mukesh"
];

console.log(people1);
const employee2={
    ...employee1,
    salary:32000
};
console.log(employee2);

// Rest operator
function calulation(...numbers)
{
    let total=0;
    for (let num of numbers)
        {
            total +=num;
        }
        console.log(total);
};
calulation(100,200,300);