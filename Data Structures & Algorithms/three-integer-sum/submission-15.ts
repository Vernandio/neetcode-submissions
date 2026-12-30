class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums: number[]): number[][] {
        let length = nums.length
        let result:number[][] = []
        nums.sort((a,b) => b-a);

        for(let i = 0; i < length-2; i++){
            if(i > 0 && nums[i] == nums[i-1]) continue;
            let target = -nums[i];
            let l = i+1, r = length-1;

            while(l < r){
                let sum = nums[l] + nums[r];
                // console.log("Sum: ", sum, " & Target: ", target)
                if(target < sum){
                    l++
                }else if(target > sum){
                    r--
                }else{
                    result.push([nums[i], nums[l], nums[r]]);
                    l++; 
                    r--;
                    while(l < r && nums[l] == nums[l-1]){
                        l++;
                    }
                    while(l < r && nums[r] == nums[r+1]){
                        r--;
                    }
                }
            }
        }

        return result
    }
}
