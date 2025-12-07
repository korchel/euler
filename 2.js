const getSumOfEvenFibonacci = () => {
  let sum = 0;
  let a = 0;
  let b = 1;
  while (b < 4000000) {
    const c = a + b;
    a = c + b;
    b = a + c;
    sum += a;
  }
  return sum;
};
console.log(getSumOfEvenFibonacci());
