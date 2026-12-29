class Solution {
public:
    int maxEqualAdjacentPairs(vector<int>& nums) {
        int equal = 0, best = 0;
        unordered_map<long long, int> count;
        for (size_t i = 1; i < nums.size(); i++) {
            long long a = min(nums[i - 1], nums[i]);
            long long b = max(nums[i - 1], nums[i]);
            if (a == b) equal++;
            else best = max(best, ++count[a << 32 | b]);   // one key per value pair
        }
        return equal + best;
    }
};
