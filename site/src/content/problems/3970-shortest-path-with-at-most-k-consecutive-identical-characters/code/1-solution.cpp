class Solution {
public:
    int shortestPath(int n, vector<vector<int>>& edges, string labels, int k) {
        vector<vector<pair<int, int>>> next(n);
        for (auto& e : edges) next[e[0]].push_back({e[1], e[2]});

        vector<int> shortest(n, INT_MAX);              // shortest streak seen per node
        using State = tuple<int, int, int>;            // distance, node, streak
        priority_queue<State, vector<State>, greater<>> heap;
        heap.push({0, 0, 1});
        while (!heap.empty()) {
            auto [dist, u, streak] = heap.top();
            heap.pop();
            if (u == n - 1) return dist;
            if (streak >= shortest[u]) continue;
            shortest[u] = streak;
            for (auto& [v, w] : next[u]) {
                int s = labels[v] == labels[u] ? streak + 1 : 1;
                if (s <= k && s < shortest[v]) heap.push({dist + w, v, s});
            }
        }
        return -1;
    }
};
