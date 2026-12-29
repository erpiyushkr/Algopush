class Solution {
    public int shortestPath(int n, int[][] edges, String labels, int k) {
        List<int[]>[] next = new List[n];
        for (int i = 0; i < n; i++) next[i] = new ArrayList<>();
        for (int[] e : edges) next[e[0]].add(new int[]{e[1], e[2]});

        int[] shortest = new int[n];                   // shortest streak seen per node
        Arrays.fill(shortest, Integer.MAX_VALUE);
        // distance, node, streak
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        heap.add(new int[]{0, 0, 1});
        while (!heap.isEmpty()) {
            int[] top = heap.poll();
            int dist = top[0], u = top[1], streak = top[2];
            if (u == n - 1) return dist;
            if (streak >= shortest[u]) continue;
            shortest[u] = streak;
            for (int[] e : next[u]) {
                int s = labels.charAt(e[0]) == labels.charAt(u) ? streak + 1 : 1;
                if (s <= k && s < shortest[e[0]]) heap.add(new int[]{dist + e[1], e[0], s});
            }
        }
        return -1;
    }
}
