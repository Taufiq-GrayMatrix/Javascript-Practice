export function calculationSalary(basicSalary)
{
    const bonus=basicSalary * 0.10;
    const totalSalary=basicSalary+bonus;

    return totalSalary;
}

export default function formatSalary (amount){
    return "₹"+ amount;
}