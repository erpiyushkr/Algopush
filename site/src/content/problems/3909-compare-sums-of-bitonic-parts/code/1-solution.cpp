class Solution {
public:
    int compareBitonicSums(vector<int>& nums) {
        long long balance = 0;
        for (size_t i = 1; i < nums.size(); i++) {
            if (nums[i] > nums[i - 1]) balance += nums[i - 1];   // before the peak
            else balance -= nums[i];                             // after the peak
        }
        return balance > 0 ? 0 : balance < 0 ? 1 : -1;
    }
};
