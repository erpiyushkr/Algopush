class Solution {
public:
    int getLength(vector<int>& nums) {
        int n = nums.size(), best = 1;
        for (int l = 0; l < n; l++) {
            unordered_map<int, int> count;
            vector<int> groups(n + 1, 0);              // groups[c]: values with count c
            int most = 0;
            for (int r = l; r < n; r++) {
                int c = ++count[nums[r]];
                if (c > 1) groups[c - 1]--;
                groups[c]++;
                most = max(most, c);

                int distinct = count.size(), half = most / 2;
                bool balanced = distinct == 1 ||
                    (most % 2 == 0 && groups[half] > 0 && groups[most] + groups[half] == distinct);
                if (balanced) best = max(best, r - l + 1);
            }
        }
        return best;
    }
};
