class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let left = 0;
        let right = numbers.length-1;

        while(left<right){
            if(numbers[left] + numbers [right] === target && left !== right){
                break;
            } 
            if(numbers[right] + numbers[left]>target){
                right--;
            }
            else {
                left++;
            }
        }
        return([left+1,right+1])
    }
}
