class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */

    isAlnum(s: string): boolean{
        return /^[a-z0-9]+$/i.test(s);
    }

    isPalindrome(s: string): boolean {
        let l = 0, r = s.length-1;
        
        while(l < r){
            while(l < r && !this.isAlnum(s.charAt(l))){
                l++;
            }
            while(l < r && !this.isAlnum(s.charAt(r))){
                r--;
            }
            if(s.charAt(l).toLowerCase() != s.charAt(r).toLowerCase()){
                return false;
            }
            l++;
            r--;
        }

        return true;
    }
}
