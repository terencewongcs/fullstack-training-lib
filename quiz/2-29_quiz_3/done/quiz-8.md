8. Create a function named sum which takes as an argument a non-empty array of integers and returns the sum of those integers.


For example:


sum([1, 2, 3]) should return 6

sum([0, 4, 4, 4]) should return 12
function sum(arr) {
  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }
  return total;
}

function sum(arr) {
  return arr.reduce((acc, curr) => acc + curr, 0);
}

Explanation:

The reduce method is used to iterate over each element in the array and accumulate a final result.
The accumulator acc starts with an initial value of 0 (specified as the second argument to reduce).
For each element curr in the array, it adds curr to the accumulator acc.
The final accumulated value is returned as the sum of all elements in the array.





