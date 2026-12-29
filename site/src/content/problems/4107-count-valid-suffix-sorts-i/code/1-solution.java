class Solution {
    public int countSuffix(int[] nums, int[] target) {
        int n = nums.length;
        Map<Integer, Integer> count = new HashMap<>();
        for (int x : nums) count.merge(x, 1, Integer::sum);
        for (int x : target) {
            if (count.merge(x, -1, Integer::sum) < 0) return 0;  // different values
        }

        int p = 0;                          // matching prefix length
        while (p < n && nums[p] == target[p]) p++;

        int s = n - 1;                      // start of the sorted tail
        while (s > 0 && target[s - 1] >= target[s]) s--;

        return Math.max(0, Math.min(p, n - 1) - s + 1);
    }
}
