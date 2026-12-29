class Solution {
    public long countSubarrays(int[] nums, long k) {
        long count = 0;
        long sum = 0;
        int left = 0;
        int n = nums.length;

        for(int right = 0; right < n; right++) {
            sum += nums[right];

            // Shrink the window from left while condition is invalid
            while(sum * (right - left + 1) >= k) {
                sum -= nums[left];
                left++;
            }

            // All subarrays ending at 'right' with start >= left are valid
            count += (right - left + 1);
        }

        return count;
    }
}
