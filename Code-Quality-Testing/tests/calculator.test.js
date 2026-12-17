import { getEmployee } from '../src/calculator.js';
import { student } from '../src/calculator.js';
import { isEligibleForBonus } from '../src/calculator.js';
import {
  test,
  expect,
  describe,
  beforeAll,
  beforeEach,
  afterAll,
  afterEach,
} from 'vitest';
import { employees } from '../src/calculator.js';

// test("Addition of two numbers", () => {
//     expect(add(2, 3)).toBe(5);
// });

// test("Addition of two number",()=>{
//     expect(add(10,5)).toBe(15);
// });

// test("New salaries of employees",()=>{
//     expect((increasesalary)).toEqual([20000, 25000, 30000, 35000]);
// })

// test("Object working or not",()=>{
//     expect((student)).toEqual({
//     name: "Priya",
//     age: 24,
//     department: "IT",
//     salary: 35000
// });
// })

// describe("Bonus Eligibility Test",()=>{

//     beforeEach(()=>{
//         console.log("starting a test");
//     })

//     test("Is the employee eligible",()=>{
//         expect((isEligibleForBonus(35000))).toBe(true);
//     });

//     test("Employee is not Eligible",()=>{
//         expect((isEligibleForBonus(25000))).toBe(false);
//     });

//     test("Employee eligible at minimum salary",()=>{
//         expect((isEligibleForBonus(30000))).toBe(true);
//     })

//     test("Invalid salary", () => {
//         expect(() => isEligibleForBonus(-5000)).toThrow("Invalid salary");
//     });
// });

// describe("Employee Tests",()=>{
//     let salary;

//     beforeEach(()=>{
//         salary=35000;
//         console.log("Before  test");
//     });

//     afterEach(()=>{
//         console.log("After test");
//     });

//     test("check salary",()=>{
//         expect(salary).toBe(35000);
//     });

//     test("check bonus eligibility",()=>{
//         expect(isEligibleForBonus(salary)).toBe(true);
//     });
// })

describe('Bonus Eligibility Test', () => {
  let salary;
  beforeAll(() => {
    console.log('Starting Employee Tests');
  });

  beforeEach(() => {
    salary = 35000;
    console.log('Running a test');
  });

  afterEach(() => {
    console.log('Test completed');
  });

  afterAll(() => {
    console.log('All Employee Tests completed');
  });

  test('Employee is eligible', () => {
    expect(isEligibleForBonus(35000)).toBe(true);
  });

  test('Test 1 - Change salary', () => {
    salary = 50000;
    expect(salary).toBe(50000);
  });

  test('Employee is not Eligible', () => {
    expect(isEligibleForBonus(25000)).toBe(false);
  });

  test('Employee eligible at minimum salary', () => {
    expect(isEligibleForBonus(30000)).toBe(true);
  });

  test('Invalid salary', () => {
    expect(() => isEligibleForBonus(-5000)).toThrow('Invalid salary');
  });

  test('check NaN value', () => {
    expect(NaN).toBeFalsy();
  });

  test('check empty value', () => {
    expect('').toBeFalsy();
  });

  test('check non-empty value', () => {
    expect('Hello').toBeTruthy();
  });
});

test('Check employee exists', () => {
  expect(employees).toContain('Priya');
});

test('Check employee exists', () => {
  expect(employees).not.toContain('Sneha');
});

test('check employees lenghth', () => {
  expect(employees).toHaveLength(3);
});

test('Check employee length is not 4', () => {
  expect(employees).not.toHaveLength(4);
});

test('Check student object', () => {
  expect(student).toMatchObject({
    name: 'Priya',
    salary: 35000,
  });
});

// test("Async function.",async()=>{
//     await expect(getEmployee()).resolves.toMatchObject({
//         name:"Rahul"
//     });
// });

test('Async function reject', async () => {
  await expect(getEmployee()).rejects.toBe('Employee not found');
});
