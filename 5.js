const getSmallestMultiple = (number) => {
  let result = 1;

  loop1: while (true) {
    for (let i = 2; i <= number; i += 1) {
      if (result % i !== 0) {
        result += 1;
        continue loop1;
      }
    }
    break;
  }

  return result;
};
console.time();
console.log(getSmallestMultiple(20));
console.timeEnd();
