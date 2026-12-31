class Solution {
    public int minimumSwaps(int[] nums) {
        int m = 0, swaps = 0;
        for (int x : nums) if (x != 0) m++;
        for (int i = 0; i < m; i++) if (nums[i] == 0) swaps++;   // zeros in the front part
        return swaps;
    }
}
