class Solution {
public:
    long long minInitialStrength(vector<int>& monsters, vector<vector<int>>& boosts) {
        int n = monsters.size();
        vector<long long> bonus(n + 1, 0);
        for (auto& b : boosts) {                 // difference array
            bonus[b[0]] += b[2];
            bonus[b[1] + 1] -= b[2];
        }
        for (int i = 1; i < n; i++) bonus[i] += bonus[i - 1];

        long long need = 0;                      // strength needed before monster i
        for (int i = n - 1; i >= 0; i--) {
            if (need > 0) need += monsters[i];
            else need = max(0LL, monsters[i] - bonus[i]);
        }
        return need;
    }
};
