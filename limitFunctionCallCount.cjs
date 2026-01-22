function limitFunctionCallCount(cb, n) {
  let count = 0; 
  return function (...args) {
    if (count >= n) {
      return null;
    }
    count++;
    return cb(...args);
  };
}
module.exports = limitFunctionCallCount;
