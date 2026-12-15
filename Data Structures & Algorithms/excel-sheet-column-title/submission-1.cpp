class Solution {
public:
    string convertToTitle(int columnNumber) {
        string result = "";
        if(columnNumber == 0) return "";

        return convertToTitle((columnNumber-1)/26) + char(((columnNumber-1)%26)+ 'A');
    }
};