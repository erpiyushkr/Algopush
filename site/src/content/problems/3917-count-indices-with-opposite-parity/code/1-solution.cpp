class Solution {
public:
    vector<int> countOppositeParity(vector<int>& nums) {
        vector<int> answer(nums.size());
        int seen[2] = {};                        // even, odd
        for (int i = nums.size() - 1; i >= 0; i--) {
            int p = nums[i] % 2;
            answer[i] = seen[1 - p];
            seen[p]++;
        }
        return answer;
    }
};
