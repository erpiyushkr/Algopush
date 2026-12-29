class Solution {
public:
    long long countPairs(vector<int>& nums, int d) {
        int n = nums.size();
        vector<int> digitSum(n, 0);
        for (int i = 0; i < n; i++) {
            for (int x = nums[i]; x > 0; x /= 10) digitSum[i] += x % 10;
        }

        long long answer = 0;
        vector<int> count(82, 0);            // digit sums go up to 81
        for (int j = d; j < n; j++) {
            count[digitSum[j - d]]++;        // index j - d is now far enough
            answer += count[digitSum[j]];
        }
        return answer;
    }
};
