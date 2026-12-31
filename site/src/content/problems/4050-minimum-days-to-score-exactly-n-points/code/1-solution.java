class Solution {
    public int minDays(int n) {
        int[] days = new int[n + 1];             // with a rest day after each streak
        int longest = 0;
        for (int s = 1; s <= n; s++) {
            while ((longest + 1) * (longest + 2) / 2 <= s) longest++;
            int best = Integer.MAX_VALUE;
            for (int k = longest; k >= 1; k--) {
                if (2L * s >= (long) best * k) break;   // shorter streaks cannot win
                best = Math.min(best, days[s - k * (k + 1) / 2] + k + 1);
            }
            days[s] = best;
        }
        return days[n] - 1;
    }
}
