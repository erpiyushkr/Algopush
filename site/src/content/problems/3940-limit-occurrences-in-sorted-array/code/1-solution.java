class Solution {
    public int[] limitOccurrences(int[] nums, int k) {
        int w = 0;                           // next position to write
        for (int x : nums)
            if (w < k || nums[w - k] != x) nums[w++] = x;
        return Arrays.copyOf(nums, w);
    }
}
