class Solution {
public:
    int minOperations(vector<int>& nums, vector<int>& locked, int k) {
        int n = nums.size();
        int unlocks = 0, start = 0, largest = 0;
        for (int i = 0; i < n; i++) {
            largest = max(largest, nums[i]);
            if (largest == i + 1) {          // block ends here
                if (i > start) {
                    for (int j = start; j <= i; j++) unlocks += locked[j];
                }
                start = i + 1;
            }
        }
        if (unlocks > k) return -1;

        vector<int> tree(n + 1, 0);
        int inversions = 0;
        for (int i = 0; i < n; i++) {
            int notLarger = 0;
            for (int x = nums[i]; x > 0; x -= x & -x) notLarger += tree[x];
            inversions += i - notLarger;     // earlier values that are larger
            for (int x = nums[i]; x <= n; x += x & -x) tree[x]++;
        }
        return unlocks + inversions;
    }
};
