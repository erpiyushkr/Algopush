class Solution {
    public int peakValleyDifference(int[] nums) {
        int result = 0;
        for (int i = 1; i + 1 < nums.length; i++) {
            int left = nums[i - 1], x = nums[i], right = nums[i + 1];
            if (x > left && x > right) result += x;
            else if (x < left && x < right) result -= x;
        }
        return result;
    }
}
