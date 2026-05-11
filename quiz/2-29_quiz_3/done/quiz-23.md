23. Create a function named difference which takes two integers as arguments and returns the absolute value of the difference.


For example:

difference(1, 2) should return 1

difference(-5, 5) should return 10

Here's the implementation of the `difference` function:

```javascript
const difference = (a, b) => {
  return Math.abs(a - b);
};

// Example usage
console.log(difference(1, 2));   // Output: 1
console.log(difference(-5, 5));  // Output: 10
```

Explanation:
- The `difference` function takes two integers `a` and `b` as arguments.
- It calculates the absolute difference between `a` and `b` using the `Math.abs` function.
- Finally, it returns the absolute value of the difference.