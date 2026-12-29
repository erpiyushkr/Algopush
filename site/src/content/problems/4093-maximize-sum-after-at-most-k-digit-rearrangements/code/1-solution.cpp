class Solution {
public:
    long long maximizeSum(vector<int>& nums, int k) {
        long long sum = 0;
        vector<long long> gains;
        for (int x : nums) {
            string digits = to_string(x);
            sort(digits.rbegin(), digits.rend());   // largest digit first
            gains.push_back(stoll(digits) - x);
            sum += x;
        }
        sort(gains.rbegin(), gains.rend());
        for (int i = 0; i < k; i++) sum += gains[i];
        return sum;
    }
};
