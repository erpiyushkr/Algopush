class Solution {
public:
    long long maxProduct(vector<int>& nums) {
        int n = nums.size();
        sort(nums.begin(), nums.end());

        long long MAX = 100000;
        long long MIN = -100000;

        vector<long long> candidates;

        // Strategy 1: Replace with MAX value
        // Replace smallest element
        candidates.push_back(MAX * nums[n-1] * nums[n-2]);
        // Replace second smallest element
        candidates.push_back(MAX * nums[0] * nums[n-1]);
        // Replace largest element
        candidates.push_back(MAX * nums[0] * nums[1]);

        // Strategy 2: Replace with MIN value
        // Replace smallest element
        candidates.push_back(MIN * nums[n-1] * nums[n-2]);
        // Replace largest element
        candidates.push_back(MIN * nums[0] * nums[1]);
        // Replace a middle element, keep the smallest and the largest
        candidates.push_back(MIN * nums[0] * nums[n-1]);

        // Strategy 3: No replacement (original maximum products)
        candidates.push_back((long long)nums[n-1] * nums[n-2] * nums[n-3]);
        candidates.push_back((long long)nums[0] * nums[1] * nums[n-1]);

        return *max_element(candidates.begin(), candidates.end());
    }
};
