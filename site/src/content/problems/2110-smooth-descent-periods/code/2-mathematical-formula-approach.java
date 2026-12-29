class Solution {
    public long getDescentPeriods(int[] prices) {
        int n = prices.length;
        long ans = 0;
        int i = 0;
        while (i < n) {
            long l = 1;
            i++;
            while (i < n && prices[i - 1] - prices[i] == 1) {
                i++;
                l++;
            }
            ans += (l + 1) * l / 2;
        }
        return ans;
    }
}
