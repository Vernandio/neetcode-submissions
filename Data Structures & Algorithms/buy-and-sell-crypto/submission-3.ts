class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let min = 10001;
        let result = 0;
        for(let x of prices){
            result = Math.max(result, x-min);
            min = Math.min(x, min);
        }

        return result;
    }
}
