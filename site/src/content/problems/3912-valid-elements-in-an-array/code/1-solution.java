class Solution {
    public List<Integer> findValidElements(int[] nums) {
        int n = nums.length;
        boolean[] valid = new boolean[n];
        for (int i = 0, top = 0; i < n; i++)
            if (nums[i] > top) { top = nums[i]; valid[i] = true; }
        for (int i = n - 1, top = 0; i >= 0; i--)
            if (nums[i] > top) { top = nums[i]; valid[i] = true; }

        List<Integer> result = new ArrayList<>();
        for (int i = 0; i < n; i++)
            if (valid[i]) result.add(nums[i]);
        return result;
    }
}
