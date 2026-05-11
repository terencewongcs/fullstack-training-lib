12. When do you use a return type of `never` and how does it differ from `void`? [Typescript]





You use a return type of never when a function never produces a return value or when it always throws an error or enters an infinite loop. This is often used in scenarios where the function is expected to never complete normally.

On the other hand, void is used when a function does not return any value explicitly. It indicates that the function may return undefined or no value at all. Unlike never, functions with a return type of void can still complete normally, even if they don't explicitly return a value.




Sure! Let's break down the provided TypeScript code:

```typescript
// Function printName
function printName(name: string): void {
  console.log(name);
}

// Calling printName function with argument 'Will'
const printer = printName('Will');

// Printing the value of printer
console.log(printer); // logs "undefined"

// Error function that always throws an error
const error = (): never => {
  throw new Error("");
};
```

1. `printName` function:
   - This is a function named `printName` that takes one parameter `name` of type `string`.
   - It logs the value of `name` to the console.
   - It has a return type of `void`, meaning it doesn't return any value explicitly.

2. `const printer = printName('Will');`:
   - This line calls the `printName` function with the argument `'Will'`.
   - The function prints `'Will'` to the console.
   - Since the function has a return type of `void`, it doesn't return any value. So, `printer` gets assigned `undefined`.

3. `console.log(printer);`:
   - This line logs the value of `printer` to the console.
   - Since `printer` is assigned the result of calling `printName`, which doesn't return anything (`void`), it logs `undefined`.

4. `const error = (): never => { throw new Error(""); };`:
   - This is a function expression that defines a function named `error`.
   - The function has an empty parameter list and returns a value of type `never`.
   - Inside the function body, it throws an error using `throw new Error("");`.
   - The return type `never` indicates that this function never produces a return value. It's typically used for functions that always throw errors or enter infinite loops.