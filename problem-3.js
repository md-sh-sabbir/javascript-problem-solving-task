function isPalindrom(str) {
  const reversed = str.split("").reverse().join("");
  return str === reversed;
}

console.log(isPalindrom("madam"));
console.log(isPalindrom("hello"));
console.log(isPalindrom("sis"));
