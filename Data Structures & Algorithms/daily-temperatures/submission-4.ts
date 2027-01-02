class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures: number[]): number[] {
        let st: number[] = []
        let result: number[] = new Array(temperatures.length).fill(0);

        for(let i = 0; i < temperatures.length; i++){
            while(st.length > 0 && temperatures[st.at(st.length-1)] < temperatures[i]){
                result[st.at(st.length-1)] = i-st.at(st.length-1);
                st.pop();
            }
            st.push(i);
        }
        
        return result;
    }
}
