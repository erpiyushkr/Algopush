class Solution {
    public int longestBalanced(String s) {
        int n = s.length(), ones = 0;
        for (char c : s.toCharArray()) ones += c - '0';
        int limit = 2 * Math.min(ones, n - ones), best = 0;
        int[][] first = new int[2 * n + 5][2];              // two positions
        for (int[] f : first) Arrays.fill(f, -1);
        int p = n + 2;                                      // shifted, never negative
        first[p][0] = 0;
        for (int i = 1; i <= n; i++) {
            p += s.charAt(i - 1) == '1' ? 1 : -1;
            for (int q = p - 2; q <= p + 2; q += 2)
                for (int start : first[q])
                    if (start >= 0 && i - start <= limit) {
                        best = Math.max(best, i - start);
                        break;
                    }
            if (first[p][0] < 0) first[p][0] = i;
            else if (first[p][1] < 0) first[p][1] = i;
        }
        return best;
    }
}
