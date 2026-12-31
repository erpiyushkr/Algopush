class Solution {
public:
    int minAdjacentSwaps(vector<int>& nums, int a, int b) {
        long long swaps = 0, mid = 0, high = 0;
        for (int x : nums) {
            if (x < a) swaps += mid + high;      // must pass all of them
            else if (x <= b) swaps += high, mid++;
            else high++;
        }
        return swaps % 1000000007;
    }
};
