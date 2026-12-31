class Solution {
public:
    long long minCost(int n, string colors, vector<vector<int>>& edges) {
        vector<vector<int>> near(n);
        for (auto& e : edges) {
            near[e[0]].push_back(e[1]);
            near[e[1]].push_back(e[0]);
        }
        vector<int> parent(n, -1), order = {0};
        for (int i = 0; i < (int) order.size(); i++) {
            int u = order[i];
            for (int v : near[u]) if (v != parent[u]) { parent[v] = u; order.push_back(v); }
        }
        vector<long long> size(n, 1), gain(n, 0);
        long long red = 0, best = 0;
        for (int i = n - 1; i >= 0; i--) {                 // children before parents
            int u = order[i];
            if (colors[u] == 'R') { red += size[u]; gain[u] += size[u]; }
            else gain[u] -= size[u];
            best = max(best, gain[u]);
            if (parent[u] >= 0) {
                size[parent[u]] += size[u];
                gain[parent[u]] += max(0LL, gain[u]);
            }
        }
        return red - best;
    }
};
