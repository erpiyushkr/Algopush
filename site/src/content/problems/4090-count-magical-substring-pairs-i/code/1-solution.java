class Solution {
    public int countMagicalPairs(String s) {
        int n = s.length();
        // substrings that start / end at an index, grouped by distinct letters
        int[][] starts = new int[n][27], ends = new int[n][27];
        for (int l = 0; l < n; l++) {
            int seen = 0, d = 0;
            for (int r = l; r < n; r++) {
                int bit = 1 << (s.charAt(r) - 'a');
                if ((seen & bit) == 0) {
                    seen |= bit;
                    d++;
                }
                starts[l][d]++;
                ends[r][d]++;
            }
        }

        int answer = 0;
        for (int j = 0; j + 1 < n; j++) {
            for (int d = 1; d <= 26; d++) {
                answer += ends[j][d] * starts[j + 1][d];
            }
        }
        return answer;
    }
}
