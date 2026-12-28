class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const map = new Map();

        for(let x of nums){
            if(map.get(x) == 1){
                return true;
            }
            map.set(x, 1);
        }

        return false;
    }
}
