class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> hash = new HashMap<>();
        List<List<Integer>> temp = new ArrayList<>();

        for(int x : nums){
            hash.put(x, hash.getOrDefault(x, 0) + 1);
        }

        // Initialize buckets
        for (int i = 0; i <= nums.length; i++) {
            temp.add(new ArrayList<>());
        }

        hash.forEach((key, value) -> {
            temp.get(value).add(key);
        });

        int length = temp.size();
        int[] result = new int[k];
        int index = 0;

        for(int i = length-1; i >= 0 && index < k; i--){
            for(int x : temp.get(i)){
                result[index] = x;
                index++;
                if(index == k) break;
            }
        }

        return result;
    }

}
