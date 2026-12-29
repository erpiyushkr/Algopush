class Solution {
    public long minCost(String s, int[] cost) {
        long total = 0;
        long[] freq = new long[26];

        for (int i = 0; i < s.length(); i++) {
            total += cost[i];
            freq[s.charAt(i) - 'a'] += cost[i];
        }

        long maxFreq = 0;
        for (int i = 0; i < 26; i++) {
            if (freq[i] > maxFreq) {
                maxFreq = freq[i];
            }
        }

        return total - maxFreq;
    }
}
