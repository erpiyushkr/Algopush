class Solution {
public:
    int findColoredRoot(vector<vector<int>>& edges, string colors) {
        int n = colors.size();
        string order = "RBW";
        vector<int> parents(n, 0), degree(n, 0);
        for (auto& e : edges) {
            int u = e[0], v = e[1];
            int a = order.find(colors[u]), b = order.find(colors[v]);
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
};
