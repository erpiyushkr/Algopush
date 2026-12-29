class Solution {
public:
    int countSuffix(vector<int>& nums, vector<int>& target) {
        int n = nums.size();
        unordered_map<int, int> count;
        for (int x : nums) count[x]++;
        for (int x : target) {
            if (--count[x] < 0) return 0;   // different values
        }

        int p = 0;                          // matching prefix length
        while (p < n && nums[p] == target[p]) p++;

        int s = n - 1;                      // start of the sorted tail
        while (s > 0 && target[s - 1] >= target[s]) s--;

        return max(0, min(p, n - 1) - s + 1);
    }
};
