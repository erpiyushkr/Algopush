class Solution {
    public int maxScore(int[] parent, int[] op, int[] score) {
        int n = parent.length;
        List<List<Integer>> children = new ArrayList<>();
        for (int i = 0; i < n; i++) children.add(new ArrayList<>());
        for (int i = 1; i < n; i++) children.get(parent[i]).add(i);

        int[] order = new int[n];
        int size = 1;                        // order[0] is the root
        for (int i = 0; i < size; i++) {
            for (int c : children.get(order[i])) order[size++] = c;
        }

        int[] best = new int[n];
        for (int i = n - 1; i >= 0; i--) {
            int node = order[i];
            best[node] = score[node];
            if (children.get(node).isEmpty()) continue;

            int smallest = Integer.MAX_VALUE;
            for (int c : children.get(node)) {
                best[node] += best[c];
                smallest = Math.min(smallest, best[c]);
            }
            if (op[node] == 1 || smallest < 0) best[node] -= smallest;
        }
        return best[0];
    }
}
