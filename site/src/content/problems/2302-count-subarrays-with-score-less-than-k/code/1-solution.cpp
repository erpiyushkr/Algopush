class Solution {
public:
    long long countSubarrays(vector<int>& nums, long long k) {
        int n = nums.size();
        long long count = 0;

        for(int i = 0; i < n; i++) {
            long long sum = 0;
            for(int j = i; j < n; j++) {
                sum += nums[j];
                long long score = sum * (j - i + 1);

                if(score < k) {
                    count++;
                } else {
                    break; // Longer subarrays will have higher scores
                }
            }
        }

        return count;
    }
};
