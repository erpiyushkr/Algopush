class Solution {
    public int longestGoodSubsequence(int[] nums) {
        int low = nums[0], high = nums[0];
        for (int x : nums) {
            low = Math.min(low, x);
            high = Math.max(high, x);
        }
        int limit = high - low;
        boolean[] composite = new boolean[Math.max(2, limit + 1)];
        composite[0] = composite[1] = true;          // 0 and 1 are not prime
        for (long p = 2; p * p <= limit; p++) {
            if (composite[(int) p]) continue;
            for (long q = p * p; q <= limit; q += p) composite[(int) q] = true;
        }

        int n = nums.length, answer = 1;
        int[] best = new int[n];
        for (int i = 0; i < n; i++) {
            best[i] = 1;
            for (int j = 0; j < i; j++) {
                if (!composite[Math.abs(nums[i] - nums[j])]) {
                    best[i] = Math.max(best[i], best[j] + 1);
                }
            }
            answer = Math.max(answer, best[i]);
        }
        return answer;
    }
}
