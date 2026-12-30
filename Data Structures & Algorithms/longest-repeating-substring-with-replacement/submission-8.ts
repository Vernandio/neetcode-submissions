class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s: string, k: number): number {
        let length = s.length
        let result = 1;
        let left = 0;

        let freq = new Array(26).fill(0);

        for(let i = 0; i < length; i++){
            freq[s.charCodeAt(i) - 65]++;
            let maxFreq = Math.max(...freq);
            while((i - left + 1) - maxFreq > k){ 
                freq[s.charCodeAt(left) - 65]--; 
                left++;
            }
            result = Math.max(result, i - left + 1);
        }

        return result;
    }
}
