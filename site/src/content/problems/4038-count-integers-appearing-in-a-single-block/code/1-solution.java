class Solution {
    public int countSpecialIntegers(int[] nums) {
        Map<Integer, Integer> blocks = new HashMap<>();
        for (int i = 0; i < nums.length; i++)
            if (i == 0 || nums[i] != nums[i - 1]) blocks.merge(nums[i], 1, Integer::sum);   // a block starts
        int special = 0;
        for (int count : blocks.values()) if (count == 1) special++;
        return special;
    }
}
