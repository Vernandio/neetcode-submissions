class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> hashMap = new HashMap<>();
        int i = 1;

        for(int x : nums){
            if(hashMap.containsKey(target-x)){
                return new int[]{hashMap.get(target-x)-1, i-1};
            }
            hashMap.put(x, i);
            i++;
        }

        return new int[]{};
    }
}
