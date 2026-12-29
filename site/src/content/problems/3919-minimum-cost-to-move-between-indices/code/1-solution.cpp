class Solution {
public:
    vector<int> minCost(vector<int>& nums, vector<vector<int>>& queries) {
        int n = nums.size();
        vector<int> right(n, 0), left(n, 0);
        for (int i = 0; i + 1 < n; i++) {
            int gap = nums[i + 1] - nums[i];
            // i + 1 is closest to i if the gap on the other side is larger
            bool goRight = i == 0 || gap < nums[i] - nums[i - 1];
            bool goLeft = i + 2 == n || gap <= nums[i + 2] - nums[i + 1];
            right[i + 1] = right[i] + (goRight ? 1 : gap);
            left[i + 1] = left[i] + (goLeft ? 1 : gap);
        }
        vector<int> answer;
        for (auto& q : queries) {
            int l = q[0], r = q[1];
            answer.push_back(l <= r ? right[r] - right[l] : left[l] - left[r]);
        }
        return answer;
    }
};
