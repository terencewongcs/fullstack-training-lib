7. Explain following code:

const promise = new Promise((resolve, reject) => {
  console.log(1);
  setTimeout(() => {
    console.log("timerStart");
    resolve("success");
    console.log("timerEnd");
  }, 0);
  console.log(2);
});

promise.then((res) => {
  console.log(res);
});

console.log(4);


Output:
1
2
4
timerStart
timerEnd
success

Explanation:

"1" and "2" are logged first because they are part of the synchronous code execution.
"4" is logged after "2" because it's also synchronous and comes after "2".
"timerStart" and "timerEnd" are logged between "2" and "4" because they are scheduled to run asynchronously with a delay of 0 milliseconds using setTimeout.
Finally, "success" is logged when the Promise resolves and the .then() callback is executed.