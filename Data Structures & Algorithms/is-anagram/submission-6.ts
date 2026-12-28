class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        const map1 = new Map();
        const map2 = new Map();
        for(let c of s){
            map1.set(c, map1.get(c)+1 || 1);
        }
        for(let c of t){
            map2.set(c, map2.get(c)+1 || 1);
        }

        if(map1.size != map2.size) return false;
        
        for(let [key, value] of map1){
            if(map2.get(key) != value) return false;
        }

        return true;
    }
}
