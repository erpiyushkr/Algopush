class Solution {
    private static final TreeSet<Integer>[] LISTS = build();

    @SuppressWarnings("unchecked")
    private static TreeSet<Integer>[] build() {
        TreeSet<Integer>[] out = new TreeSet[]{new TreeSet<>(), new TreeSet<>()};   // even, odd
        for (int len = 1; len <= 9; len++) {
            int low = (int) Math.pow(10, (len + 1) / 2 - 1);
            for (int half = low; half < low * 10; half++) {
                int p = half;
                for (int h = len % 2 == 1 ? half / 10 : half; h > 0; h /= 10) p = p * 10 + h % 10;
                out[p % 2].add(p);
            }
        }
        return out;
    }

    public long minOperations(int[] nums) {
        long total = 0;
        for (int x : nums) {
            Integer above = LISTS[x % 2].ceiling(x), below = LISTS[x % 2].floor(x);
            int best = Integer.MAX_VALUE;
            if (above != null) best = above - x;
            if (below != null) best = Math.min(best, x - below);
            total += best / 2;
        }
        return total;
    }
}
