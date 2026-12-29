class Solution {
    public boolean checkEqualPartitions(int[] nums, long target) {
        long total = 1;
        for (int num : nums) {
            total *= num;
            if (total > target * target) return false;
        }
        if (total != target * target) return false;

        return backtrack(nums, 0, 1, target);
    }

    private boolean backtrack(int[] nums, int start, long product, long target) {
        if (product == target) return true;
        if (product > target || start >= nums.length) return false;

        for (int i = start; i < nums.length; i++) {
            if (backtrack(nums, i + 1, product * nums[i], target)) {
                return true;
            }
        }
        return false;
    }
}
