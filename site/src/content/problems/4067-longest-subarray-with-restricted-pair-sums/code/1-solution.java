class Solution {
    private static final int V = 500;

    public int maxSubarray(int[] nums) {
        int[] count = new int[V + 1];
        int best = 0, left = 0;
        for (int right = 0; right < nums.length; right++) {
            while (conflict(count, nums[right])) count[nums[left++]]--;
            count[nums[right]]++;
            best = Math.max(best, right - left + 1);
        }
        return best;
    }

    private boolean conflict(int[] count, int x) {
        for (int a = 1; 2 * a <= x; a++) {              // a + b = x
            int b = x - a;
            if (a == b ? count[a] >= 2 : count[a] > 0 && count[b] > 0) return true;
        }
        for (int a = 1; a + x <= V; a++) {              // a + x = c
            if (count[a] > 0 && count[a + x] > 0) return true;
        }
        return false;
    }
}
