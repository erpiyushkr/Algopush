class Solution {
    public long maxSum(int[] nums, int k, int mul) {
        Arrays.sort(nums);
        long total = 0;
        for (int i = 0; i < k; i++)
            total += (long) nums[nums.length - 1 - i] * Math.max(mul - i, 1);   // never below 1
        return total;
    }
}
