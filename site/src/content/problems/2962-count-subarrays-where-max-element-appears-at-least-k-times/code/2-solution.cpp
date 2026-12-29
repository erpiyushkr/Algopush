class Solution {
public:
    long long countSubarrays(vector<int>& nums, int k) {
        int max_num = *max_element(nums.begin(), nums.end());
        long long count = 0;
        int max_count = 0;
        int left = 0;
        int n = nums.size();

        for(int right = 0; right < n; right++) {
            if(nums[right] == max_num) {
                max_count++;
            }

            while(max_count >= k) {
                count += (n - right);
                if(nums[left] == max_num) {
                    max_count--;
                }
                left++;
            }
        }

        return count;
    }
};
