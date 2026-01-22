const cacheFunction = require("../cacheFunction.cjs");
function square(n) {
  console.log("Calculating...");
  return n * n;
}
const cachedSquare = cacheFunction(square);
console.log(cachedSquare(5));  
console.log(cachedSquare(5));  
console.log(cachedSquare(6));  
console.log(cachedSquare(6)); 
