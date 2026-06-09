// Exercise #1: For Each Function
const employeeSalaries = [20005, 40000, 32000, 14500, 344000];

function addSalary5000(previousSalary) {
  // Start coding here
  return previousSalary + 5000;
}

function forEach(array, operation) {
  // Start coding here
  let newArray = [];
  for (let salary of array) {
    newArray.push(operation(salary));
  }
  return newArray;
}

// Using `forEach` function here

let newEmployeeSalaries;

newEmployeeSalaries = forEach(employeeSalaries, addSalary5000)

console.log(newEmployeeSalaries); // [25005, 45000, 37000, 19500, 349000]

/*
====================================

1. ใน Exercise นี้ ฟังก์ชันใดเป็น Callback Function?  =>  addSalary5000 เป็น callback function เพราะถูกเรียกไปใช้ใน function forEach

2. ใน Exercise นี้ ฟังก์ชันใดเป็น Higher Order Function? =>   forEach เป็น Higher Order Function เพราะมีการนำ callback function มาใช้เป็น parameter

====================================
*/
