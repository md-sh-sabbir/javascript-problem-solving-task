function removeDuplicates(arr){
    const result = []

    for(let num of arr){
        if(!result.includes(num)){
            result.push(num)
        }
    }

    return result
}

console.log(removeDuplicates([1, 1, 2, 3, 3]));