class Solution {
    public double minPrice(int[] prices, int[] discounts) {
        Arrays.sort(prices);
        Arrays.sort(discounts);
        long total = 0;                               // in hundredths
        int j = discounts.length - 1;
        for (int i = prices.length - 1; i >= 0; i--, j--) {
            int d = j >= 0 ? discounts[j] : 0;
            total += (long) prices[i] * (100 - d);
        }
        return total / 100.0;
    }
}
