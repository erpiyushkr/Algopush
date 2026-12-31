class Solution {
    public int minActivationCost(int[][] edges, int[] values) {
        final long NONE = (long) 1e18;
        int n = values.length;
        // the two cheapest edges to odd neighbours
        long[] first = new long[n], second = new long[n];
        Arrays.fill(first, NONE);
        Arrays.fill(second, NONE);
        long best = NONE;
        for (int[] e : edges) {
            boolean oddU = Integer.bitCount(values[e[0]]) % 2 == 1;
            boolean oddV = Integer.bitCount(values[e[1]]) % 2 == 1;
            long c = e[2];
            if (oddU == oddV) {
                best = Math.min(best, c);
                continue;
            }
            int even = oddU ? e[1] : e[0];
            if (c < first[even]) {
                second[even] = first[even];
                first[even] = c;
            } else {
                second[even] = Math.min(second[even], c);
            }
        }
        for (int v = 0; v < n; v++) best = Math.min(best, first[v] + second[v]);
        return best >= NONE ? -1 : (int) best;
    }
}
