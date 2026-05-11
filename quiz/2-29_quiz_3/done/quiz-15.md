15. Create a function named allGreaterThanThree which accepts an unspecified number of integer arguments and returns true only if all passed arguments are greater than 3.


For example:


allGreaterThanThree(1, 3, 5) should return false

allGreaterThanThree(4, 6) should return true

function allGreaterThanThree(...args) {
  return args.filter(num => num <= 3).length === 0;
}

function allGreaterThanThree(...args) {
  return args.every(num => num > 3);
}

function allGreaterThanThree(...args) {
  for (let i = 0; i < args.length; i++) {
    if (args[i] <= 3) {
      return false;
    }
  }
  return true;
}