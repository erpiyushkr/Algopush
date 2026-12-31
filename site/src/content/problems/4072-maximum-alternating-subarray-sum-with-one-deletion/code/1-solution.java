class Solution {
    public long maxAlternatingSum(int[] nums) {
        final long NONE = -1_000_000_000_000_000_000L;
        long plus0 = NONE, minus0 = NONE, plus1 = NONE, minus1 = NONE;
        long oldPlus = NONE, oldMinus = NONE, best = NONE;   // from two positions back
        for (int x : nums) {
            long p0 = x + Math.max(0, minus0);
            long m0 = plus0 - x;
            long p1 = x + Math.max(minus1, oldMinus);
            long m1 = Math.max(plus1, oldPlus) - x;
            oldPlus = plus0;
            oldMinus = minus0;
            plus0 = p0; minus0 = m0; plus1 = p1; minus1 = m1;
            best = Math.max(best, Math.max(Math.max(p0, m0), Math.max(p1, m1)));
        }
        return best;
    }
}
