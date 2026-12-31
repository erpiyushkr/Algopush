class Solution {
public:
    int countSpecialIntegers(vector<int>& nums) {
        unordered_map<int, int> blocks;
        for (size_t i = 0; i < nums.size(); i++)
            if (i == 0 || nums[i] != nums[i - 1]) blocks[nums[i]]++;   // a block starts
        int special = 0;
        for (auto& [value, count] : blocks) special += count == 1;
        return special;
    }
};
