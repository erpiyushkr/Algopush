class Solution {
public:
    int minimumSwaps(vector<int>& nums) {
        int m = nums.size() - count(nums.begin(), nums.end(), 0);
        return count(nums.begin(), nums.begin() + m, 0);   // zeros in the front part
    }
};
