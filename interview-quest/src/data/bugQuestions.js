export const bugQuestions = [
  {
    code: `function factorial(n) {
  if (n = 0) return 1;
  return n * factorial(n - 1);
}`,
    options: [
      'The base case should use === instead of = (assignment vs comparison)',
      'The recursive call should be factorial(n + 1)',
      'Missing a return statement',
      'The function needs a for loop instead',
    ],
    answer: 0,
  },
  {
    code: `for (let i = 0; i <= arr.length; i++) {
  console.log(arr[i]);
}`,
    options: [
      'Should use a while loop instead',
      'Off-by-one: condition should be i < arr.length',
      'console.log cannot print array items',
      'i should start at 1',
    ],
    answer: 1,
  },
  {
    code: `function isEven(num) {
  if (num % 2 = 0) {
    return true;
  }
  return false;
}`,
    options: [
      'The modulo operator does not work on numbers',
      'Should use num / 2 instead of num % 2',
      'Assignment (=) used instead of equality (===)',
      'Missing a semicolon at the end',
    ],
    answer: 2,
  },
  {
    code: `let total = 0;
for (let i = 0; i < items.length; i++) {
  let total = total + items[i].price;
}`,
    options: [
      'items.price is spelled wrong',
      'Re-declaring "total" with let inside the loop shadows the outer variable',
      'The loop should use forEach only',
      'Prices cannot be added with +',
    ],
    answer: 1,
  },
  {
    code: `function findMax(arr) {
  let max = 0;
  for (let n of arr) {
    if (n > max) max = n;
  }
  return max;
}
// Called with findMax([-5, -2, -8])`,
    options: [
      'The for-of loop is invalid syntax',
      'max should start at Number.MAX_VALUE not 0, so negative-only arrays work correctly',
      'arr must be sorted first',
      'The function needs a return type declaration',
    ],
    answer: 1,
  },
];
