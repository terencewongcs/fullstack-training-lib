22. Create a function named throwOn2 which accepts an integer as an argument and returns the integer if it is not 2.  If it is 2, the function should throw an error with message "2 is not allowed."

For example:

throwOn2(3) should return 3
throwOn2(2) should throw an error and error.message should be "2 is not allowed"


Here's the implementation of the `throwOn2` function:

```javascript
const throwOn2 = (num) => {
  if (num === 2) {
    throw new Error("2 is not allowed");
  } else {
    return num;
  }
};

// Example usage
try {
  console.log(throwOn2(3)); // Output: 3
  // Uncomment the line below to test throwing an error
  // console.log(throwOn2(2));
} catch (error) {
  console.log(error.message); // Output: 2 is not allowed
}
```

Explanation:
- The `throwOn2` function takes an integer `num` as an argument.
- It checks if `num` is equal to 2.
- If `num` is equal to 2, it throws an error with the message "2 is not allowed".
- Otherwise, it returns the integer `num`.