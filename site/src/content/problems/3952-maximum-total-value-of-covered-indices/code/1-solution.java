class Solution {
    public long maxTotal(int[] nums, String s) {
        long total = 0;
        int n = nums.length;
        for (int i = 0; i < n; i++) {
            if (s.charAt(i) == '0') continue;
            int smallest = i > 0 ? nums[i - 1] : 0;   // the free cell on the left
            total += smallest;
            while (i < n && s.charAt(i) == '1') {
                total += nums[i];
                smallest = Math.min(smallest, nums[i]);
                i++;
            }
            total -= smallest;                        // one cell stays empty
        }
        return total;
    }
}
