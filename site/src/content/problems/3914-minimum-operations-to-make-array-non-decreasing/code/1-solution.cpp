class Solution {
public:
    long long minOperations(vector<int>& nums) {
        long long answer = 0;
        for (size_t i = 1; i < nums.size(); i++) {
            answer += max(0, nums[i - 1] - nums[i]);     // size of the drop
        }
        return answer;
    }
};
