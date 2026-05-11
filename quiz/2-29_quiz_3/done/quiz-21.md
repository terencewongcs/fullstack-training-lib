21. Create a function named reverse which takes a non-empty array as an argument and returns a reversed array without mutating the input.


For example:


reverse([1, 2, 3]) should return [3, 2, 1]

reverse([1, 0]) should return [0, 1]

Here's the implementation of the `reverse` function:

```javascript
const reverse = (arr) => {
  return arr.slice().reverse();
};

// Example usage
console.log(reverse([1, 2, 3])); // Output: [3, 2, 1]
console.log(reverse([1, 0]));    // Output: [0, 1]
```

Explanation:
- The `reverse` function takes a non-empty array `arr` as an argument.
- It uses the `slice` method to create a shallow copy of the array `arr`.
- Then, it uses the `reverse` method to reverse the order of elements in the copied array.
- Finally, it returns the reversed array without mutating the original input array.