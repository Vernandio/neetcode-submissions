class Solution {
public:
    int maxNumberOfBalloons(string text) {
        int result = 0;
        int arr[26] = {0};

        for(char c : text){
            arr[c-'a']++;
        }
        
        while(true){
            if(arr['a'-'a'] > 0 && arr['b'-'a'] > 0 && arr['l'-'a'] > 1 && arr['o'-'a'] > 1 && arr['n'-'a'] > 0){
                arr['a'-'a']--;
                arr['b'-'a']--;
                arr['l'-'a']-=2;
                arr['o'-'a']-=2;
                arr['n'-'a']--;
                result++;
            }else{
                break;
            }
        }

        return result;
    }
};