class Solution {
public:
    vector<int> maxProductPair(vector<int>& nums, int target) {
        unordered_map<int, int> first;
        int n = nums.size(), best = INT_MAX;
        for (int i = 0; i < n; i++) first.emplace(nums[i], i);   // keeps the first index
        vector<int> result = {-1, -1};
        for (int i = 0; i < n; i++) {
            int x = nums[i];
            if (2 * x <= target || x >= best) continue;
            auto partner = first.find(target - x);
            if (partner != first.end()) {
                best = x;
                result = {i, partner->second};
            }
        }
        return result;
    }
};
