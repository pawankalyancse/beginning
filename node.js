// console.log("ohmSreeDhakshinaMurthyNamaha");

// let n = 5;
// for (let i = 1; i <= n; i++) {
//     console.log("* ".repeat(i));
// }

// let n = 5;
// for (let i = 1; i <= n; i++) {
//     let row = "";
//     for (let j = 1; j <= i; j++) {
//         row += "* ";
//     }
//     console.log(row);
// }

// let a = [2, 3, 4, 5]
// for (const i of a) {
//     console.log(i);
// }

// let n = 5;
// for (let i = n; i > 0; i--) {
//     console.log("* ".repeat(i));
// }

// let n = 5;
// for (let i = n; i > 0; i--) {
//     let row = " "
//     for (let j = i; j > 0; j--) {
//         row += "* "
//     }
//     console.log(row);
// }

// let n = 5;
// for (let i = 1; i <= n; i++) {
//     console.log(" ".repeat(n - i), "* ".repeat(i));
// }

// let n = 5;
// for (let i = 1; i <= n; i++) {
//     let row = "";
//     for (let s = 1; s <= n - i; s++) {
//         row += " "
//     }
//     for (let j = 1; j <= i; j++) {
//         row += "* "
//     }
//     console.log(row);
// }

// let n = 5;

// for (let i = 1; i <= n; i++) {
//     let row = "";

//     // spaces
//     for (let s = 1; s <= n - i; s++) {
//         row += " ";
//     }

//     // stars
//     for (let j = 1; j <= i; j++) {
//         row += "* ";
//     }

//     console.log(row);
// }

// let n = 5;
// for (let i = 1; i <= n; i++) {
//     let row = "";
//     for (let j = 1; j <= i; j++) {
//         row += j + "";
//     }
//     console.log(row);
// }

// let n = 5;
// for (let i = 1; i<=n; i++) {
//     console.log((i + " ").repeat(i));
// }

// let n = 5;
// for (let i = 1; i <= n; i++) {
//     let row = " ";
//     for (let j = 1; j <= i; j++) {
//         row += i + " ";
//     }
//     console.log(row);
// }


// let n = 5;
// let num = 0;
// for (let i = 1; i <= n; i++) {
//     let row = " ";
//     for (let j = 1; j <= i; j++) {
//         row += ++num + " ";
//     }
//     console.log(row);
// }


// let n = 8;
// for(i = 1; i <= n; i++) {
//     let row = " ";
//     for (let j = 1; j <= n; j++) {
//         if (i===1 || i===n || j===1 || j===n) row += "* ";
//         else row += "  ";
//     }
//     console.log(row);
// }


// let n = 9;
// for (let i = 1; i <= n; i++) {
//     let row = " ";
//     for (let s = 1; s <= n-i; s++) {
//         row += " ";
//     }
//     for (let j = 1; j <= i; j++) {
//         row += "* "
//     }
//     console.log(row);
// }

// for (let i = n - 1; i >= 1; i--) {
//     let row = " ";
//     for (let s = 1; s <= n - i; s++) {
//         row += " ";
//     }
//     for (let j = 1; j <= i; j++) {
//         row += "* "
//     }
//     console.log(row);
// }

// const n = 3;
// // upper half
// for (let i = 1; i <= n; i++) {
//   let row = "";
//   for (let s = 1; s <= n - i; s++) row += " ";
//   for (let j = 1; j <= i; j++) row += "* ";
//   console.log(row);
// }
// // lower half
// for (let i = n - 1; i >= 1; i--) {
//   let row = "";
//   for (let s = 1; s <= n - i; s++) row += " ";
//   for (let j = 1; j <= i; j++) row += "* ";
//   console.log(row);
// }


// let n = 5;
// for (let i = 1; i <= n; i++) {
//     console.log(" ".repeat(n-i) + "* ".repeat(i));
// }
// for (let j = n - 1; j >= 1; j--) {
//     console.log(" ".repeat(n - j) + "* ".repeat(j));
// }

// const isPrime = (num) => {
//     if (num <= 1) return false;

//     for (let i = 2; i <= Math.sqrt(num); i++) {
//         if (num % i === 0) return false;
//     }
//     return true;
// }

// console.log(isPrime(29));
// console.log(isPrime(8));
// console.log(isPrime(0));
// console.log(isPrime(-29));

// const getUsers = () => {
//     return [
//         {id: 1, name: "PawanKalyan"},
//         {id: 2, name: "MohanKumar"},
//         {id: 3, name: "SivaKumar"}
//     ];
// }

// const getOrders = () => {
//     return [
//         {userId: 1, orderID: 101, product: "Laptop"},
//         {userId: 2, orderID: 102, product: "IWatch"},
//         {userId: 2, orderID: 103, product: "IPhone"}
//     ];
// }


// // Simulated DB functions

// async function getUsers() {
//   return [
//     { id: 1, name: "Pawan" },
//     { id: 2, name: "Kumar" },
//     { id: 3, name: "Ravi" }
//   ];
// }

// async function getOrdersByUserId(userId) {
//   const orders = [
//     { id: 101, userId: 1, product: "Laptop" },
//     { id: 102, userId: 1, product: "Mouse" },
//     { id: 103, userId: 2, product: "Keyboard" }
//   ];

//   return orders.filter(order => order.userId === userId);
// }


// // Main function
// async function getUsersWithOrders() {
//   const users = await getUsers();

//   return Promise.all(
//     users.map(async (user) => ({
//       ...user,
//       orders: await getOrdersByUserId(user.id)
//     }))
//   );
// }


// // Calling the function (no then/catch)
// async function main() {
//   const result = await getUsersWithOrders();
//   console.log(result);
// }

// main();

// const greaterThanTen = (arr) => {
//   let ans = arr.filter(x => x > 10)
//   return ans;
// }

// console.log(greaterThanTen([10, 20, 7, 30, 50]));

// let arr = [20, 10, 30, 45, 100, 50];
// console.log(arr.filter(x => x > 25));

// const evenSqrs = (arr) => {
//   let ans = arr.filter( x => x % 2 == 0).map(y => y * y);
//   return ans;
// }
// console.log(evenSqrs([2,4,5,6,10,13]));

const findEleAndInd = (arr) => {
  arr.find(x => x > 10)
  arr.findIndex((val, ind) => ind)
  return;
}
