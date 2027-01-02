class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens: string[]): number {
        let st: number[] = [];

        for(let s of tokens){
            if(s == "+"){
                let a = st.pop();
                let b = st.pop();
                st.push(a+b);
            }else if(s == "-"){
                let a = st.pop();
                let b = st.pop();
                st.push(b-a);
            }else if(s == "*"){
                let a = st.pop();
                let b = st.pop();
                st.push(a*b);
            }else if(s == "/"){
                let a = st.pop();
                let b = st.pop();
                st.push(Math.trunc(b/a));
            }else{
                st.push(parseInt(s));
            }
        }

        return st.at(0);
    }
}
