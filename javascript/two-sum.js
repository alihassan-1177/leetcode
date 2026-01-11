function twoSum(nums, target) {
    if(nums.length < 2) return

    let result = []

    for(let i = 0; i < nums.length; i++){
        let n1 = nums[i]
        
        for(let j = i + 1; j < nums.length; j++){
            let n2 = nums[j]
            if((n1 + n2) == target){
                result.push(i)
                result.push(j)
                break
            }
        }

        if(result.length == 2){
            break
        }

    }

    return result
};

console.log("RESULT FOR NUMS [2,7,11,15] AND TARGET 9 => " , twoSum([2,7,11,15], 9))
console.log("RESULT FOR NUMS [3,2,4] AND TARGET 6 => " , twoSum([3,2,4], 6))
console.log("RESULT FOR NUMS [3,3] AND TARGET 6 => " , twoSum([3,3], 6))
console.log("RESULT FOR NUMS [3,1,3] AND TARGET 6 => " , twoSum([3,1,3], 6))
console.log("RESULT FOR NUMS [2,5,5,11] AND TARGET 10 => " , twoSum([2,5,5,11], 10))