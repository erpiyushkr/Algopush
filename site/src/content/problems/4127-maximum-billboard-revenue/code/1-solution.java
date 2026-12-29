class Solution {
    public long maxRevenue(int[] positions, int[] revenue, int gap, int boost) {
        int n = positions.length;
        long[] left = new long[n + 1], right = new long[n + 1];
        for (int i = 0; i < n; i++) {
            int j = firstAtLeast(positions, positions[i] - gap + 1);
            left[i + 1] = Math.max(left[i], revenue[i] + left[j]);
        }
        for (int i = n - 1; i >= 0; i--) {
            int j = firstAtLeast(positions, positions[i] + gap);
            right[i] = Math.max(right[i + 1], revenue[i] + right[j]);
        }

        long best = left[n];
        for (int i = 0; i < n; i++) {
            int a = firstAtLeast(positions, positions[i] - 2 * gap + 1);
            int b = firstAtLeast(positions, positions[i] + 2 * gap);
            best = Math.max(best, (long) boost * revenue[i] + left[a] + right[b]);
        }
        return best;
    }

    // index of the first position that is >= x
    private int firstAtLeast(int[] positions, int x) {
        int lo = 0, hi = positions.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (positions[mid] >= x) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
