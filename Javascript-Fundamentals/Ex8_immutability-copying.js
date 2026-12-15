// Immutability
const employee={
    name:"Taufiq",
    salary:65000
};

const updatedEmployee={
    ...employee,
    salary:10000
};

console.log(employee.salary);
console.log(updatedEmployee.salary);

// Shallow Copy :A shallow copy creates a new outer object, but nested objects are still shared.
// const employee={
//     name:"Rahul",
//     address:{
//         city:"Mira Road"
//     }
// };

// const copy={...employee};
// copy.name="Priya";
// copy.address.city="Bandra";

// console.log(employee.name);
// console.log(employee.address.city);

// Deep Copy:-A deep copy creates a separate copy of nested objects too.
const employee1 = {
    name: "Rahul",
    address: {
        city: "Mumbai"
    }
};

const copy= structuredClone(employee1);

copy.name="Priya";
copy.address.city="Mira Road";

console.log(copy.name);
console.log(copy.address.city);