const isPalindrome = (number) => {
  const string = number.toString();
  const reversedString = string.split("").reverse().join("");
  if (string === reversedString) {
    return true;
  }
  return false;
};

const getBiggestPalindrome = () => {
  let biggestPalindrome = 0;

  for (let i = 999; i > 99; i -= 1) {
    for (let j = i; j > 99; j -= 1) {
      const number = i * j;
      if (isPalindrome(number)) {
        if (number > biggestPalindrome) {
          biggestPalindrome = number;
        }
      }
    }
  }

  return biggestPalindrome;
};
console.time();
console.log(getBiggestPalindrome());
console.timeEnd();
