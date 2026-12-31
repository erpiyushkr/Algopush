class Solution {
public:
    int minDeletions(vector<int>& nums) {
        int deletions = 0;
        for (size_t i = 1; i < nums.size(); i++)
            if ((nums[i] ^ nums[i - 1]) == 0) deletions++;   // equal neighbours
        return deletions;
    }
};
