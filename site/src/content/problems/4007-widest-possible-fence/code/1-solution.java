class Solution {
    public int maximumWidth(int[] planks) {
        Map<Long, Integer> count = new HashMap<>();
        for (int p : planks) count.merge((long) p, 1, Integer::sum);
        Long[] heights = count.keySet().toArray(new Long[0]);

        Map<Long, Integer> width = new HashMap<>(count);   // target height -> planks
        for (int i = 0; i < heights.length; i++) {
            long a = heights[i];
            int ca = count.get(a);
            width.merge(2 * a, ca / 2, Integer::sum);
            for (int j = i + 1; j < heights.length; j++) {
                width.merge(a + heights[j], Math.min(ca, count.get(heights[j])), Integer::sum);
            }
        }

        int best = 0;
        for (int w : width.values()) best = Math.max(best, w);
        return best;
    }
}
