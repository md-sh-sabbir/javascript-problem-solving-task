function findEvenNum(arr){
    const result = arr.filter(num => {
        return num % 2 === 0
    })

    return result

}

console.log(findEvenNum([1, 2, 3, 4, 5, 6]));