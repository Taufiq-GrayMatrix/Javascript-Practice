function calculateEmployeeSalary(basicSalary, bonus,tax){
    const totalSalary= basicSalary + bonus;


    const taxAmount= totalSalary * tax/100;

    const finalSalary = totalSalary - taxAmount;

    return {
        basicSalary,
        bonus,
        totalSalary,
        taxAmount,
        finalSalary
    };
}

const employee = calculateEmployeeSalary(30000, 5000, 10);

console.log("Employee salary Details:");
console.log(employee);