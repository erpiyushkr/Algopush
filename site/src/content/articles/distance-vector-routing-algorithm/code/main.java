import java.util.*;

class DistanceVector {
    static final int INF = 1_000_000_000;

    // cost[r][v] is INF if there is no link. Returns the final distances.
    static int[][] distances(int[][] cost) {
        int n = cost.length;
        int[][] dist = new int[n][];
        for (int r = 0; r < n; r++) { dist[r] = cost[r].clone(); dist[r][r] = 0; }
        while (true) {
            int[][] next = new int[n][];             // uses only the old lists
            for (int r = 0; r < n; r++) {
                next[r] = dist[r].clone();
                for (int v = 0; v < n; v++) {
                    if (v == r || cost[r][v] == INF) continue;
                    for (int t = 0; t < n; t++)
                        if (dist[v][t] < INF)
                            next[r][t] = Math.min(next[r][t], cost[r][v] + dist[v][t]);
                }
            }
            if (Arrays.deepEquals(next, dist)) return dist;
            dist = next;
        }
    }
}
