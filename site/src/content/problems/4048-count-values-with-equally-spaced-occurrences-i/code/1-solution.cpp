class Solution {
public:
    int countSpecialIntegers(vector<int>& nums) {
        vector<vector<int>> at(101);
        for (int i = 0; i < (int)nums.size(); i++) at[nums[i]].push_back(i);
        int count = 0;
        for (auto& p : at)
            if (p.size() == 3 && p[0] + p[2] == 2 * p[1]) count++;
        return count;
    }
};
