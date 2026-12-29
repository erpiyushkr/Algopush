class Solution {
    public long finishTime(int n, int[][] edges, int[] baseTime) {
        List<Integer>[] children = new List[n];
        for (int i = 0; i < n; i++) children[i] = new ArrayList<>();
        int[] parent = new int[n];
        parent[0] = -1;
        for (int[] e : edges) {
            children[e[0]].add(e[1]);
            parent[e[1]] = e[0];
        }
        int[] order = new int[n];                   // parents before children
        int size = 1;
        for (int i = 0; i < size; i++) {
            for (int child : children[order[i]]) order[size++] = child;
        }

        long[] earliest = new long[n], latest = new long[n];
        Arrays.fill(earliest, Long.MAX_VALUE);
        long finish = 0;
        for (int i = n - 1; i >= 0; i--) {
            int node = order[i], p = parent[node];
            finish = baseTime[node];
            if (!children[node].isEmpty()) finish += 2 * latest[node] - earliest[node];
            if (p >= 0) {
                earliest[p] = Math.min(earliest[p], finish);
                latest[p] = Math.max(latest[p], finish);
            }
        }
        return finish;                              // the root comes last
    }
}
