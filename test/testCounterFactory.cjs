const counterFactory = require("../counterFactory.cjs");
const counter = counterFactory();
console.log(counter.increment()); 
console.log(counter.increment()); 
console.log(counter.increment()); 
console.log(counter.decrement()); 
console.log(counter.decrement()); 
