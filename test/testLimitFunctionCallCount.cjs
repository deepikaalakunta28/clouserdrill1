const limitFunctionCallCount = require("../limitFunctionCallCount.cjs");
function sayHello() {
  console.log("Hello");
  return "Hello";
}
const limitedHello = limitFunctionCallCount(sayHello, 3);
console.log(limitedHello()); 
console.log(limitedHello()); 
console.log(limitedHello()); 
console.log(limitedHello()); 
console.log(limitedHello()); 
