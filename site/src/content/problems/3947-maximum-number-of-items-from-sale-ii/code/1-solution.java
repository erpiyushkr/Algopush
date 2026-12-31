class Solution {
    public int maximumSaleItems(int[][] items, int budget) {
        int n = items.length;
        int[] count = new int[n + 1], gifts = new int[n + 1];
        for (int[] it : items) count[it[0]]++;
        for (int f = 1; f <= n; f++)
            for (int m = f; m <= n; m += f) gifts[f] += count[m];

        Arrays.sort(items, (a, b) -> a[1] - b[1]);
        long low = items[0][1], left = budget, total = 0;
        for (int[] it : items) {
            long price = it[1];
            if (price > 2 * low || price > left) break;
            long buy = Math.min(gifts[it[0]] - 1, left / price);
            total += 2 * buy;                  // each copy brings a gift
            left -= buy * price;
        }
        return (int) (total + left / low);
    }
}
