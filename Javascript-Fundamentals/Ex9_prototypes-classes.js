// Prototypes:-objects can inherit properties and methods from other objects through prototypes
const employee={
    greet:function()
    {
        console.log("Welcome to Gray Matrix");
    }
};

// const developer=Object.create(employee);
developer.name="Rahul";
console.log(developer.name);
developer.greet();

// Classes:-A class is a template for creating objects.
class Employee{
    constructor(name,role)
    {
        this.name=name;
        this.role=role;
    }

    displayDetails()
    {
        console.log(this.name,this.role);
    }
}
const emp1=new Employee("Rahul","Software Tester");
const emp2=new Employee("Priya","Developer");

emp1.displayDetails();
emp2.displayDetails();