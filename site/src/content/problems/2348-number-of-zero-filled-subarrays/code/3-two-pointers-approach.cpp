class Solution {
public:
    long long zeroFilledSubarray(vector<int>& nums) {
        long long result = 0;
        int left = 0;

        for (int right = 0; right < nums.size(); right++) {
            if (nums[right] != 0) {
                left = right + 1;
            } else {
                result += (right - left + 1);
            }
        }

        return result;
    }
};
