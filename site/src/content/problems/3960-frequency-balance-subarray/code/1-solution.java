class Solution {
    public int getLength(int[] nums) {
        int n = nums.length, best = 1;
        for (int l = 0; l < n; l++) {
            Map<Integer, Integer> count = new HashMap<>();
            int[] groups = new int[n + 1];             // groups[c]: values with count c
            int most = 0;
            for (int r = l; r < n; r++) {
                int c = count.merge(nums[r], 1, Integer::sum);
                if (c > 1) groups[c - 1]--;
                groups[c]++;
                most = Math.max(most, c);

                int distinct = count.size(), half = most / 2;
                boolean balanced = distinct == 1 ||
                    (most % 2 == 0 && groups[half] > 0 && groups[most] + groups[half] == distinct);
                if (balanced) best = Math.max(best, r - l + 1);
            }
        }
        return best;
    }
}
