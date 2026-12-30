class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        let l = 0, r = heights.length-1
        let result:number = 0;

        while(l < r){
            result = Math.max(Math.min(heights[l], heights[r]) * (r-l), result);
            if(heights[l] < heights[r]) l++;
            else r--;
        }

        return result;
    }
}
