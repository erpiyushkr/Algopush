class Solution {
    public int[] getMaximumXor(int[] nums, int maximumBit) {
        int n = nums.length;
        int maxVal = (1 << maximumBit) - 1;
        int[] ans = new int[n];

        // The first query uses the whole array
        int cumulativeXor = 0;
        for (int num : nums) {
            cumulativeXor ^= num;
        }

        for (int i = 0; i < n; i++) {
            ans[i] = maxVal ^ cumulativeXor;
            // Remove the last element for the next query
            cumulativeXor ^= nums[n - 1 - i];
        }

        return ans;
    }
}
