class Solution {
    public int countCompleteSubarrays(int[] nums) {
        int count = 0;
        Set<Integer> distinct = new HashSet<>();
        for (int num : nums) {
            distinct.add(num);
        }
        int totalDistinct = distinct.size();

        for (int i = 0; i < nums.length; i++) {
            Set<Integer> current = new HashSet<>();
            for (int j = i; j < nums.length; j++) {
                current.add(nums[j]);
                if (current.size() == totalDistinct) {
                    count++;
                }
            }
        }
        return count;
    }
}
