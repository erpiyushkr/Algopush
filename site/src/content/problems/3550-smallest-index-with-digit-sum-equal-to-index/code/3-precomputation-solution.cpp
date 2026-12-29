class Solution {
public:
    int smallestIndex(vector<int>& nums) {
        // Precompute digit sums for 0-1000
        vector<int> digitSums(1001, 0);
        for(int i = 0; i <= 1000; ++i) {
            int n = i, sum = 0;
            while(n > 0) {
                sum += n % 10;
                n /= 10;
            }
            digitSums[i] = sum;
        }

        for(int i = 0; i < nums.size(); ++i) {
            if(nums[i] <= 1000 && digitSums[nums[i]] == i)
                return i;
        }
        return -1;
    }
};
