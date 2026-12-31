class Solution {
    public long minEnergy(int n, int brightness, int[][] intervals) {
        long bulbs = (brightness + 2) / 3;
        Arrays.sort(intervals, (p, q) -> Integer.compare(p[0], q[0]));
        long time = 0, last = -1;                    // last covered moment
        for (int[] it : intervals) {
            long from = Math.max(it[0], last + 1);
            if (it[1] < from) continue;              // already covered
            time += it[1] - from + 1;
            last = it[1];
        }
        return bulbs * time;
    }
}
