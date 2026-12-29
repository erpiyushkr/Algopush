class Solution {
public:
    int maxScore(vector<int>& parent, vector<int>& op, vector<int>& score) {
        int n = parent.size();
        vector<vector<int>> children(n);
        for (int i = 1; i < n; i++) children[parent[i]].push_back(i);

        vector<int> order = {0};
        for (int i = 0; i < (int)order.size(); i++) {
            int node = order[i];
            for (int c : children[node]) order.push_back(c);
        }

        vector<int> best(n);
        for (int i = n - 1; i >= 0; i--) {
            int node = order[i];
            best[node] = score[node];
            if (children[node].empty()) continue;

            int smallest = INT_MAX;
            for (int c : children[node]) {
                best[node] += best[c];
                smallest = min(smallest, best[c]);
            }
            if (op[node] == 1 || smallest < 0) best[node] -= smallest;
        }
        return best[0];
    }
};
