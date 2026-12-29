class Solution {
    public long zeroFilledSubarray(int[] nums) {
        long result = 0;
        int left = 0;

        for (int right = 0; right < nums.length; right++) {
            if (nums[right] != 0) {
                left = right + 1;
            } else {
                result += (right - left + 1);
            }
        }

        return result;
    }
}
