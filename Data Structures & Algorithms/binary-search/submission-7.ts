class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    binarySearch(start: number, end: number, nums: number[], target: number): number{
        if(end < start) return -1;
        let mid = Math.floor(start + (end-start) / 2);
        
        if(nums[mid] == target){
            return mid;
        }else if(nums[mid] < target){
            return this.binarySearch(mid+1, end, nums, target);
        }else if(nums[mid] > target){
            return this.binarySearch(start, mid-1, nums, target);
        }

    }

    search(nums: number[], target: number): number {
        return this.binarySearch(0, nums.length-1, nums, target);
    }
}
