class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        let map = new Map();
        let result:string[][] = new Array();
        let i = 0;

        for(let s of strs){
            let arr:number[] = new Array(26).fill(0);; 
            for(let c of s){
                arr[c.charCodeAt(0)-'a'.charCodeAt(0)]++;
            }

            if(map.has(arr.join(","))){
                result[map.get(arr.join(","))!].push(s);
            }else{
                map.set(arr.join(","), i);
                result[i] = [s];
                i++;
            }
        }

        return result;
    }
}
