19. Create a function named compose which accepts an unspecified number of single-argument functions as arguments and returns a function which executes those functions from left to right.

For example:

If,

const addOne = (a) => a + 1;
const multiplyByTwo = (b) => b * 2;

Then,

compose(addOne, multiplyByTwo)(3) should return 8.


Here's the implementation of the `compose` function:

```javascript
const compose = (...funcs) => {
  return (value) => {
    return funcs.reduce((acc, func) => {
      return func(acc);
    }, value);
  };
};

// Example functions
const addOne = (a) => a + 1;
const multiplyByTwo = (b) => b * 2;

// Using compose function
const composedFunction = compose(addOne, multiplyByTwo);

// Calling the composed function with argument 3
const result = composedFunction(3);

console.log(result); // Output: 8
```

Explanation:
- The `compose` function accepts an unspecified number of single-argument functions using the rest parameter syntax (`...funcs`).
- It returns a new function that takes a single argument `value`.
- Inside the returned function, it uses the `reduce` method to execute each function in `funcs` from left to right, passing the result of each function call as the argument to the next function.
- Finally, it returns the result of the composition.