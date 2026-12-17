// Calculator function for Vitest practice.
export function isEligibleForBonus(salary) {
  if (
    typeof salary !== 'number' ||
    !Number.isFinite(salary) ||
    !Number.isInteger(salary) ||
    salary < 0
  ) {
    throw new Error('Invalid salary');
  }
  if (salary >= 30000) {
    return true;
  } else {
    return false;
  }
}

export const student = {
  name: 'Priya',
  age: 24,
  department: 'IT',
  salary: 35000,
};

export const employees = ['Rahul', 'Priya', 'Amit'];

export function getEmployee() {
  // return Promise.resolve({
  return Promise.reject('Employee not found');
}
