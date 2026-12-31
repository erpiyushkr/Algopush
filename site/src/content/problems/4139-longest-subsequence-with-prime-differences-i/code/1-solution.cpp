class Solution {
public:
    int longestGoodSubsequence(vector<int>& nums) {
        return (nums.size() + 1) / 2;    // every second index
    }
};
