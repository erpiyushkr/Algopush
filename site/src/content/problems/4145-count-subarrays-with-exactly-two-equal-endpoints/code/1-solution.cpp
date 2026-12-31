class Solution {
public:
    int countSubarrays(vector<int>& nums) {
        unordered_set<int> values(nums.begin(), nums.end());
        return nums.size() - values.size();   // every copy after the first one
    }
};
