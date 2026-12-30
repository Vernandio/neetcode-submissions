class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1: string, s2: string): boolean {
        if(s1.length > s2.length) return false;

        let length1 = s1.length;
        let length = s2.length;

        let temp1 = new Array(26).fill(0)
        let temp = new Array(26).fill(0)

        for(let x of s1){
            temp1[x.charCodeAt(0)-97]++;
        }

        for(let i = 0; i < length; i++){
            temp[s2[i].charCodeAt(0)-97]++;
            if(i >= length1){
                temp[s2[i-length1].charCodeAt(0)-97]--;
            }
            if (temp1.every((value, index) => value === temp[index])) {
                return true;
            }
        }

        return false;
    }
}
