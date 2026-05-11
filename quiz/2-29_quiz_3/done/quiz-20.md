20. Create a function named setDefault which takes an argument of any value and returns a function, which when passed a truthy argument, returns that truthy argument, and when passed a falsy argument, returns the original argument passed to setDefault.

For example:

setDefault(72)(true) should return true
setDefault('foobar')(false) should return 'foobar'


Here's the implementation of the `setDefault` function:

```javascript
const setDefault = (defaultValue) => {
  return (value) => {
    return value ? value : defaultValue;
  };
};

// Example usage
const defaultTrue = setDefault(72);
console.log(defaultTrue(true)); // Output: true

const defaultString = setDefault('foobar');
console.log(defaultString(false)); // Output: 'foobar'
```

Explanation:
- The `setDefault` function takes an argument `defaultValue` which can be any value.
- It returns a new function that takes a single argument `value`.
- Inside the returned function, it checks if the `value` is truthy. If it is, it returns the `value`. Otherwise, it returns the `defaultValue` passed to the `setDefault` function.