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
