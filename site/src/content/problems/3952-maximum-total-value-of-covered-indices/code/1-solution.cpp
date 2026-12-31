class Solution {
public:
    long long maxTotal(vector<int>& nums, string s) {
        long long total = 0;
        int n = nums.size();
        for (int i = 0; i < n; i++) {
            if (s[i] == '0') continue;
            int smallest = i > 0 ? nums[i - 1] : 0;   // the free cell on the left
            total += smallest;
            while (i < n && s[i] == '1') {
                total += nums[i];
                if (smallest) smallest = min(smallest, nums[i]);
                i++;
            }
            total -= smallest;                        // one cell stays empty
        }
        return total;
    }
};
