25. Create a function named onlyTruthy which takes as an argument an array of values and returns an array consisting of only those values which are truthy (equivalent to true).


For example:


onlyTruthy([false, true, true]) should return [true, true]

onlyTruthy([0, 1, '', 'a']) should return [1, 'a']

/////////////////////////////////////////

Here's the implementation of the `onlyTruthy` function:

```javascript
const onlyTruthy = (values) => {
  return values.filter(value => value);
};

// Example usage
console.log(onlyTruthy([false, true, true]));  // Output: [true, true]
console.log(onlyTruthy([0, 1, '', 'a']));      // Output: [1, 'a']
```

Explanation:
- The `onlyTruthy` function takes an array of values `values` as an argument.
- It uses the `filter` method to create a new array containing only the truthy values.
- In the filter callback function, `value` evaluates to true if it is truthy, and false otherwise.
- The `filter` method returns a new array containing only the truthy values.