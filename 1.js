const getSumOfLinearSequence = (d, target) => {
  const a1 = d;
  const n = Math.floor((target - 1) / d);
  const sum = (n * (2 * a1 + (n - 1) * d)) / 2;
  return sum;
};

const getSumeOfMultiples = (target, ...multiples) => {
  const sum = multiples.reduce(
    (acc, multiple) => acc + getSumOfLinearSequence(multiple, target),
    0
  );
  const commonMultiple = multiples.reduce((acc, multiple) => acc * multiple, 1);
  const excess = getSumOfLinearSequence(commonMultiple, target);
  return sum - excess;
};

console.log(getSumeOfMultiples(10, 3, 5));
