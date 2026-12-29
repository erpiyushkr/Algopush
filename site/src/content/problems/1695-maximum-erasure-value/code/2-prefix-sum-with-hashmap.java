class Solution {
    public int maximumUniqueSubarray(int[] nums) {
        int n = nums.length;
        int[] prefix = new int[n+1];
        for (int i = 0; i < n; i++) {
            prefix[i+1] = prefix[i] + nums[i];
        }

        Map<Integer, Integer> lastSeen = new HashMap<>();
        int maxSum = 0;
        int start = 0;

        for (int i = 0; i < n; i++) {
            if (lastSeen.containsKey(nums[i]) && lastSeen.get(nums[i]) >= start) {
                start = lastSeen.get(nums[i]) + 1;
            }
            lastSeen.put(nums[i], i);
            int currentSum = prefix[i+1] - prefix[start];
            maxSum = Math.max(maxSum, currentSum);
        }
        return maxSum;
    }
}
