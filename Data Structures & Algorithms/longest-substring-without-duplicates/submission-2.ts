class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        let result = 0;
        let l = 0, r = 0;
        let check:boolean[] = new Array(26).fill(false);

        while(r < s.length){
            while(check[s[r]] == true){
                check[s[l]] = false;
                l++;
            }
            result = Math.max(result, r-l+1);
            check[s[r]] = true;
            r++;
        }
        result = Math.max(result, r-l);

        return result;
    }
}
