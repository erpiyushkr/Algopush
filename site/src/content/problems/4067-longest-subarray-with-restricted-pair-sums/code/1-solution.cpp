class Solution {
public:
    int maxSubarray(vector<int>& nums) {
        const int V = 500;
        vector<int> count(V + 1, 0);
        auto conflict = [&](int x) {
            for (int a = 1; 2 * a <= x; a++) {          // a + b = x
                int b = x - a;
                if (a == b ? count[a] >= 2 : count[a] && count[b]) return true;
            }
            for (int a = 1; a + x <= V; a++) {          // a + x = c
                if (count[a] && count[a + x]) return true;
            }
            return false;
        };

        int best = 0, left = 0, n = nums.size();
        for (int right = 0; right < n; right++) {
            while (conflict(nums[right])) count[nums[left++]]--;
            count[nums[right]]++;
            best = max(best, right - left + 1);
        }
        return best;
    }
};
