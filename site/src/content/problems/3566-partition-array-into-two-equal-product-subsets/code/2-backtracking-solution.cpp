class Solution {
public:
    bool checkEqualPartitions(vector<int>& nums, long long target) {
        return backtrack(nums, 0, 1, 1, target);
    }

    // Put nums[i] into the first or the second subset
    bool backtrack(vector<int>& nums, int i, long long first, long long second, long long target) {
        // Prune: products only grow, so neither may exceed the target
        if (first > target || second > target) return false;
        if (i == nums.size()) return first == target && second == target;

        return backtrack(nums, i + 1, first * nums[i], second, target)
            || backtrack(nums, i + 1, first, second * nums[i], target);
    }
};
