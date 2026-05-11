
9. Create a function named removeVowels which takes a string as an argument and returns that string with all vowels removed.


Vowels are considered the following characters: a, e, i, o, u, A, E, I, O, U


For example:


removeVowels('Hello World') should return 'Hll Wrld'

removeVowels('FOOBAR') should return 'FBR'

function removeVowels(str) {
  return str.replace(/[aeiouAEIOU]/g, '');
}

function removeVowels(str) {
  const vowels = 'aeiouAEIOU';
  let result = '';
  for (let i = 0; i < str.length; i++) {
    if (!vowels.includes(str[i])) {
      result += str[i];
    }
  }
  return result;
}