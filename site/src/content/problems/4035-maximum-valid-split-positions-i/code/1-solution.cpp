class Solution {
    // removed == -1 keeps every element
    int score(const vector<int>& nums, int removed) {
        int n = nums.size(), g = 0;
        for (int i = 0; i < n; i++) {
            if (i != removed) g = gcd(g, nums[i]);
        }
        vector<int> a;
        for (int i = 0; i < n; i++) {
            if (i != removed) a.push_back(nums[i]);
        }
        int p = 0, q = a.size() - 1;
        for (int cur = a[p]; cur != g; ) cur = gcd(cur, a[++p]);
        for (int cur = a[q]; cur != g; ) cur = gcd(cur, a[--q]);
        return max(0, q - p);
    }

public:
    int maxValidSplits(vector<int>& nums) {
        int best = 0;
        for (int r = -1; r < (int)nums.size(); r++) best = max(best, score(nums, r));
        return best;
    }
};
