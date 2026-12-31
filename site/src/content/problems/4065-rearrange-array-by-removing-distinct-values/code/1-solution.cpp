class Solution {
public:
    vector<int> rearrangeArray(vector<int>& nums) {
        unordered_map<int, int> seen;
        vector<pair<int, int>> order;            // (round, value)
        for (int x : nums) order.push_back({seen[x]++, x});
        sort(order.begin(), order.end());
        vector<int> ans;
        for (auto& [round, x] : order) ans.push_back(x);
        return ans;
    }
};
