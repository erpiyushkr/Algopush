class Solution {
    public int maximumUniqueSubarray(int[] nums) {
        boolean[] freq = new boolean[10001];
        int maxSum = 0, currentSum = 0;
        int left = 0;

        for (int right = 0; right < nums.length; right++) {
            while (freq[nums[right]]) {
                freq[nums[left]] = false;
                currentSum -= nums[left];
                left++;
            }
            freq[nums[right]] = true;
            currentSum += nums[right];
            maxSum = Math.max(maxSum, currentSum);
        }
        return maxSum;
    }
}
