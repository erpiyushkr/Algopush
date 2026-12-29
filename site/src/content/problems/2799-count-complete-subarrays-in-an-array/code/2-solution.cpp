class Solution {
public:
    int countCompleteSubarrays(vector<int>& nums) {
        int n = nums.size();
        unordered_set<int> distinct(nums.begin(), nums.end());
        int totalDistinct = distinct.size();

        unordered_map<int, int> window;
        int left = 0, count = 0;

        for (int right = 0; right < n; right++) {
            window[nums[right]]++;

            while (window.size() == totalDistinct) {
                count += n - right;
                window[nums[left]]--;
                if (window[nums[left]] == 0) {
                    window.erase(nums[left]);
                }
                left++;
            }
        }

        return count;
    }
};
