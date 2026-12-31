class Solution {
    public long minCost(int n, String colors, int[][] edges) {
        List<List<Integer>> near = new ArrayList<>();
        for (int i = 0; i < n; i++) near.add(new ArrayList<>());
        for (int[] e : edges) {
            near.get(e[0]).add(e[1]);
            near.get(e[1]).add(e[0]);
        }
        int[] parent = new int[n], order = new int[n];
        parent[0] = -1;
        int count = 1;
        for (int i = 0; i < count; i++) {
            int u = order[i];
            for (int v : near.get(u)) if (v != parent[u]) { parent[v] = u; order[count++] = v; }
        }
        long[] size = new long[n], gain = new long[n];
        long red = 0, best = 0;
        for (int i = n - 1; i >= 0; i--) {                 // children before parents
            int u = order[i];
            size[u]++;
            if (colors.charAt(u) == 'R') { red += size[u]; gain[u] += size[u]; }
            else gain[u] -= size[u];
            best = Math.max(best, gain[u]);
            if (parent[u] >= 0) {
                size[parent[u]] += size[u];
                gain[parent[u]] += Math.max(0, gain[u]);
            }
        }
        return red - best;
    }
}
