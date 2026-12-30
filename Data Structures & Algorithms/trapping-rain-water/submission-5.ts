class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        let prefix: number[] = [0];
        let suffix: number[] = [0];
        let result = 0, length = height.length;

        for(let x of height){
            prefix.push(Math.max(prefix.at(prefix.length-1), x));
        }

        for(let i = length-1; i >= 0; i--){
            suffix.push(Math.max(suffix.at(suffix.length-1), height[i]));
        }

        for(let i = 0; i < length; i++){
            result += (Math.min(prefix[i], suffix[length-i])-height[i] > 0 ? Math.min(prefix[i], suffix[length-i])-height[i] : 0);
        }

        return result;
    }
}
