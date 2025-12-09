const isPrimeNumber = (number) => {
  let n = 2;

  while (n < number) {
    if (number % n === 0) {
      return false;
    }
    n += 1;
  }
  return true;
};

const getGretestPrimeFactor = (number) => {
  let n = 2;
  let result;

  while (n <= number ** 0.5) {
    if (number % n === 0 && isPrimeNumber(n)) {
      console.log(n);
      result = n;
    }
    n += 1;
  }
  return result;
};
console.time();
console.log(getGretestPrimeFactor(600851475143), "fin");
console.timeEnd();
