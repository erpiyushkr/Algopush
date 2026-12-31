class Solution {
public:
    int minActivationCost(vector<vector<int>>& edges, vector<int>& values) {
        const long long NONE = 1e18;
        int n = values.size();
        auto odd = [&](int v) { return __builtin_popcount(values[v]) % 2 == 1; };
        // the two cheapest edges to odd neighbours
        vector<long long> first(n, NONE), second(n, NONE);
        long long best = NONE;
        for (auto& e : edges) {
            int u = e[0], v = e[1];
            long long c = e[2];
            if (odd(u) == odd(v)) {
                best = min(best, c);
                continue;
            }
            int even = odd(u) ? v : u;
            if (c < first[even]) second[even] = first[even], first[even] = c;
            else second[even] = min(second[even], c);
        }
        for (int v = 0; v < n; v++) best = min(best, first[v] + second[v]);
        return best >= NONE ? -1 : best;
    }
};
