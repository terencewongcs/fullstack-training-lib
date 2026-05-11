24. Create a function named promisifyFunction which takes a synchronous function fn with an unspecified argument signature as an argument and returns a function with the same argument signature that returns a promise which resolves to the output of fn with passed arguments.

For example:

If,

const add = (a, b) => a + b
const multiplyByTwo = (c) => c * 263

// Example usage
const promisifiedAdd = promisifyFunction(add);
promisifiedAdd(2, 3).then(result => {
    console.log(result);  // Output: 5
});

const promisifiedMultiplyByTwo = promisifyFunction(multiplyByTwo);
promisifiedMultiplyByTwo(7).then(result => {
    console.log(result);  // Output: 1841
});


/////////////////

Here's the implementation of the `promisifyFunction` function:

```javascript
const promisifyFunction = (fn) => {
  return (...args) => {
    return new Promise((resolve, reject) => {
      try {
        const result = fn(...args);
        resolve(result);
      } catch (error) {
        reject(error);
      }
    });
  };
};

// Example functions
const add = (a, b) => a + b;
const multiplyByTwo = (c) => c * 263;

// Example usage
const promisifiedAdd = promisifyFunction(add);
promisifiedAdd(2, 3).then(result => {
  console.log(result);  // Output: 5
});

const promisifiedMultiplyByTwo = promisifyFunction(multiplyByTwo);
promisifiedMultiplyByTwo(7).then(result => {
  console.log(result);  // Output: 1841
});
```

Explanation:
- The `promisifyFunction` function takes a synchronous function `fn` as an argument.
- It returns a new function that takes any number of arguments using the rest parameter syntax (`...args`).
- Inside the returned function, it creates a new Promise.
- It tries to execute the provided function `fn` with the passed arguments (`...args`).
- If the function call is successful, it resolves the Promise with the result.
- If the function call throws an error, it rejects the Promise with the error.