function sumOfAllNum(arr) {
  const result =  arr.reduce((total, num) => {
    return total + num
  });

  return result
}

console.log(sumOfAllNum([1, 2, 3, 4]));
