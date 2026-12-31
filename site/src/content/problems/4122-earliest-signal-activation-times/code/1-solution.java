class Solution {
    public long[] earliestActivationTimes(int n, int[][] edges, int[] requiredSignals) {
        List<List<int[]>> out = new ArrayList<>();
        for (int i = 0; i < n; i++) out.add(new ArrayList<>());
        for (int[] e : edges) out.get(e[0]).add(e);
        long[] time = new long[n];
        Arrays.fill(time, -1);
        PriorityQueue<long[]> signals = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        signals.add(new long[]{0, 0});
        requiredSignals[0] = 1;   // the start counts as one signal to node 0
        while (!signals.isEmpty()) {
            long[] s = signals.poll();
            long now = s[0];
            int v = (int) s[1];
            if (time[v] != -1 || --requiredSignals[v] > 0) continue;
            time[v] = now;
            for (int[] e : out.get(v)) signals.add(new long[]{now + e[2], e[1]});
        }
        return time;
    }
}
