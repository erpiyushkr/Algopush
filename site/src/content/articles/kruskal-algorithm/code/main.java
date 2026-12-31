import java.util.*;

class Kruskal {
    static int find(int[] leader, int x) {
        while (leader[x] != x) x = leader[x] = leader[leader[x]];
        return x;
    }

    // edges: {weight, a, b}. Returns -1 if the graph is not connected.
    static long minimumTree(int n, int[][] edges) {
        int[][] sorted = edges.clone();
        Arrays.sort(sorted, (p, q) -> Integer.compare(p[0], q[0]));
        int[] leader = new int[n];
        for (int i = 0; i < n; i++) leader[i] = i;
        long total = 0;
        int taken = 0;
        for (int[] e : sorted) {
            int a = find(leader, e[1]), b = find(leader, e[2]);
            if (a == b) continue;            // would close a circle
            leader[a] = b;
            total += e[0];
            taken++;
        }
        return taken == n - 1 ? total : -1;
    }
}
