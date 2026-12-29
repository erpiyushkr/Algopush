class Solution {
public:
    long long countSubarrays(vector<int>& nums, int k) {
        map<int, int> mp;
        long long count = 0;
        int max_num = *max_element(nums.begin(), nums.end());
        int left = 0;
        int n = nums.size();

        for(int right = 0; right < n; right++) {
            mp[nums[right]]++;

            while(mp[max_num] >= k) {
                count += (n - right);
                mp[nums[left]]--;
                left++;
            }
        }

        return count;
    }
};
