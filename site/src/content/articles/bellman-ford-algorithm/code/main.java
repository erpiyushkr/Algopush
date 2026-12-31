import java.util.*;

class BellmanFord {
    static final long INF = Long.MAX_VALUE;

    // edges: {from, to, weight}. null means: there is a negative cycle.
    static long[] shortest(int n, int[][] edges, int start) {
        long[] dist = new long[n];
        Arrays.fill(dist, INF);
        dist[start] = 0;
        for (int round = 0; round < n; round++) {
            boolean changed = false;
            for (int[] e : edges) {
                if (dist[e[0]] == INF) continue;      // not reached yet
                if (dist[e[0]] + e[2] < dist[e[1]]) {
                    dist[e[1]] = dist[e[0]] + e[2];
                    changed = true;
                }
            }
            if (!changed) return dist;
        }
        return null;       // round V still found something better
    }
}
