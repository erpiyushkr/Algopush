class Solution {
public:
    long long finishTime(int n, vector<vector<int>>& edges, vector<int>& baseTime) {
        vector<vector<int>> children(n);
        vector<int> parent(n, -1);
        for (auto& e : edges) {
            children[e[0]].push_back(e[1]);
            parent[e[1]] = e[0];
        }
        vector<int> order = {0};                    // parents before children
        for (int i = 0; i < (int)order.size(); i++) {
            int node = order[i];
            for (int child : children[node]) order.push_back(child);
        }

        vector<long long> earliest(n, LLONG_MAX), latest(n, 0);
        long long finish = 0;
        for (int i = n - 1; i >= 0; i--) {
            int node = order[i];
            finish = baseTime[node];
            if (!children[node].empty()) finish += 2 * latest[node] - earliest[node];
            if (parent[node] >= 0) {
                earliest[parent[node]] = min(earliest[parent[node]], finish);
                latest[parent[node]] = max(latest[parent[node]], finish);
            }
        }
        return finish;                              // the root comes last
    }
};
