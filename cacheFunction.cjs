function cacheFunction(cb) {
  let cache = {}; 
  function inner(arg) {
    if (cache[arg] !== undefined) {
      return cache[arg];   
    }
    let result = cb(arg);
    cache[arg] = result;
    return result;
  }
  return inner;
}
module.exports = cacheFunction;
