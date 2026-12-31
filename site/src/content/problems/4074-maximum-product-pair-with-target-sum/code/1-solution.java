class Solution {
    public int[] maxProductPair(int[] nums, int target) {
        Map<Integer, Integer> first = new HashMap<>();
        for (int i = 0; i < nums.length; i++) first.putIfAbsent(nums[i], i);
        int best = Integer.MAX_VALUE;
        int[] result = {-1, -1};
        for (int i = 0; i < nums.length; i++) {
            int x = nums[i];
            if (2 * x > target && x < best && first.containsKey(target - x)) {
                best = x;
                result = new int[]{i, first.get(target - x)};
            }
        }
        return result;
    }
}
