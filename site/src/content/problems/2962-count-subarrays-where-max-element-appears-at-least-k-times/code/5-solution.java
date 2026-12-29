class Solution {
    public long countSubarrays(int[] nums, int k) {
        long count = 0;
        int maxE = Arrays.stream(nums).max().getAsInt();
        List<Integer> indices = new ArrayList<>();

        for(int i = 0; i < nums.length; i++) {
            if(nums[i] == maxE) {
                indices.add(i);
            }

            int size = indices.size();
            if(size >= k) {
                int last_index = indices.get(size - k);
                count += last_index + 1;
            }
        }
        return count;
    }
}
// TC: O(n)
// SC: O(m) where m is number of max elements
