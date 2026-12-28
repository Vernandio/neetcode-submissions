class Solution {
    public boolean hasDuplicate(int[] nums) {
        Set<Integer> temp = new HashSet<Integer>();

        for(int x : nums){
            if(temp.contains(x)){
                return true;
            }
            temp.add(x);
        }

        return false;
    }
}