class Solution {
    public long countIntersectingIntervals(int[][] intervals) {
        int n = intervals.length;
        int[] starts = new int[n], ends = new int[n];
        for (int i = 0; i < n; i++) {
            starts[i] = intervals[i][0];
            ends[i] = intervals[i][1];
        }
        Arrays.sort(starts);
        Arrays.sort(ends);

        long apart = 0;
        int j = 0;                        // intervals that end before this start
        for (int start : starts) {
            while (ends[j] < start) j++;
            apart += j;
        }
        return (long) n * (n - 1) / 2 - apart;
    }
}
