# Conditional User Name Extractor (Filter & Map Chaining)

A JavaScript utility that filters an array of user objects based on an age criteria and transforms the remaining data into a clean array of full names.

## 🚀 Purpose

In real-world applications, you often need to slice data based on specific conditions (e.g., age restrictions, active status) before displaying it. This script demonstrates how to combine (**chain**) multiple native JavaScript array methods to filter and format data efficiently in a single, readable pipeline.

## 💻 Code Example

```javascript
// Expected Output:
// ['Peter Moore', 'Henry Duke', 'Merry Jane'] Age should be Above 20

const users = [
  {
    firstName: "Peter",
    lastName: "Moore",
    age: 30,
    status: "active",
  },
  {
    firstName: "John",
    lastName: "Snow",
    age: 20,
    status: "inactive",
  },
  {
    firstName: "Henry",
    lastName: "Duke",
    age: 40,
    status: "active",
  },
  {
    firstName: "Merry",
    lastName: "Jane",
    age: 30,
    status: "inactive",
  },
];

const result = users
  .filter((user) => user.age > 20)
  .map((user) => `${user.firstName}` + " " + `${user.lastName}`);

console.log(result);