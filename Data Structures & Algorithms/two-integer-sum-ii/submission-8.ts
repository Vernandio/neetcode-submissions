class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers: number[], target: number): number[] {
        let i = 0, r = numbers.length-1;

        while(i < r){
            if(target < numbers[i] + numbers[r]){
                r--;
            }else if(target > numbers[i] + numbers[r]){
                i++;
            }else{
                return [i+1, r+1];
            }
        }
        

        return [];
    }
}
