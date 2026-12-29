class Solution {
public:
    int findMirrorException(vector<int>& nums) {
        unordered_set<int> seen(nums.begin(), nums.end());
        for (int x : nums) {
            int rev = 0;
            for (int y = x; y > 0; y /= 10) {
                rev = rev * 10 + y % 10;
            }
            if (!seen.count(rev)) return x;
        }
        return -1;
    }
};
