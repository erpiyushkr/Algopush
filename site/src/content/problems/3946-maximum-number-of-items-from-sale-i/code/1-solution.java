class Solution {
    public int maximumSaleItems(int[][] items, int budget) {
        int[] best = new int[budget + 1];
        int cheapest = Integer.MAX_VALUE;
        for (int[] a : items) {
            int value = 0, price = a[1];             // counts the item itself too
            for (int[] b : items) if (b[0] % a[0] == 0) value++;
            for (int b = budget; b >= price; b--)
                best[b] = Math.max(best[b], best[b - price] + value);
            cheapest = Math.min(cheapest, price);
        }
        int answer = 0;
        for (int b = 0; b <= budget; b++)
            answer = Math.max(answer, best[b] + (budget - b) / cheapest);
        return answer;
    }
}
