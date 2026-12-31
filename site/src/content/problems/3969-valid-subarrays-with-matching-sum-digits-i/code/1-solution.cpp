class Solution {
public:
    int countValidSubarrays(vector<int>& nums, int x) {
        int n = nums.size(), count = 0;
        for (int l = 0; l < n; l++) {
            long long sum = 0;
            for (int r = l; r < n; r++) {
                sum += nums[r];
                if (sum % 10 != x) continue;     // the cheap test first
                long long first = sum;
                while (first >= 10) first /= 10;
                if (first == x) count++;
            }
        }
        return count;
    }
};
