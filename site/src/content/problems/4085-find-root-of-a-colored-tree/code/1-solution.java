class Solution {
    public int findColoredRoot(int[][] edges, String colors) {
        int n = colors.length();
        String order = "RBW";
        int[] parents = new int[n], degree = new int[n];
        for (int[] e : edges) {
            int u = e[0], v = e[1];
            int a = order.indexOf(colors.charAt(u)), b = order.indexOf(colors.charAt(v));
            if (a == b) return -1;
            int child = (a + 1) % 3 == b ? v : u;
            if (++parents[child] > 1) return -1;
            degree[u]++;
            degree[v]++;
        }
        for (int i = 0; i < n; i++) {
            if (parents[i] == 0) return degree[i] <= 2 ? i : -1;
        }
        return -1;
    }
}
