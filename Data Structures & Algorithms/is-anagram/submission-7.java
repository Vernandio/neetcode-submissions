class Solution {
    public boolean isAnagram(String s, String t) {
        int[] x1 = new int[26];
        int[] x2 = new int[26];

        for(char c : s.toCharArray()){
            x1[c-'a']++;
        }
        for(char c : t.toCharArray()){
            x2[c-'a']++;
        }

        for(int i = 0; i < 26; i++){
            if(x1[i] != x2[i]) return false;
        }

        return true;
    }
}
