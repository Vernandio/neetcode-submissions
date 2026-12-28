class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const x = new Map();

        for(let i = 0; i < nums.length; i++){
            if(x.has(target-nums[i])){
                return [x.get(target-nums[i]), i];
            }
            x.set(nums[i], i);
        }

        return [];
    }
}
