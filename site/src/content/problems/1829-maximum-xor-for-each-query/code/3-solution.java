class Solution {
    public int[] getMaximumXor(int[] nums, int maximumBit) {
        int n = nums.length;
        int max_val = (1 << maximumBit) - 1;
        int[] prefix = new int[n + 1];
        int[] ans = new int[n];

        // Compute prefix XOR
        for (int i = 0; i < n; i++) {
            prefix[i + 1] = prefix[i] ^ nums[i];
        }

        // Compute answers in reverse
        for (int i = 0; i < n; i++) {
            ans[i] = max_val ^ prefix[n - i];
        }

        return ans;
    }
}
