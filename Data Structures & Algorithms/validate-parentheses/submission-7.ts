class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        const st = new Array();

        for(let c of s){
            if(c == ")"){
                if(st.length > 0 && st[st.length-1] == '('){
                    st.pop();
                }else{
                    return false;
                }
            }else if(c == "}"){
                if(st.length > 0 && st[st.length-1] == '{'){
                    st.pop();
                }else{
                    return false;
                }
            }else if(c == "]"){
                if(st.length > 0 && st[st.length-1] == '['){
                    st.pop();
                }else{
                    return false;
                }
            }else{
                st.push(c);
            }
        }
        if(st.length > 0) return false;

        return true;
    }
}
