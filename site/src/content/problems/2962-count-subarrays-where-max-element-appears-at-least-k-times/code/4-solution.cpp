class Solution {
public:
    long long countSubarrays(vector<int>& nums, int k) {
        int n = nums.size();
        long long max_count = 0;
        long long count = 0;
        int maxi = *max_element(begin(nums), end(nums));
        int i = 0;
        int j = 0;

        while(j < n) {
            if(nums[j] == maxi)
                max_count++;

            while(max_count >= k) {
                count += (n - j);
                if(nums[i] == maxi)
                    max_count--;
                i++;
            }
            j++;
        }
        return count;
    }
};
