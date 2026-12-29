class Solution {
    public long countSubarrays(int[] nums, long k) {
        int n = nums.length;
        long count = 0;

        for(int i = 0; i < n; i++) {
            long sum = 0;
            for(int j = i; j < n; j++) {
                sum += nums[j];
                long score = sum * (j - i + 1);

                if(score < k) {
                    count++;
                } else {
                    break; // Longer subarrays will have higher scores
                }
            }
        }

        return count;
    }
}
