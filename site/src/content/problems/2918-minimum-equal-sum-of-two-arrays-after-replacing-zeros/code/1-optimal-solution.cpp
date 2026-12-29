class Solution {
public:
    long long minSum(vector<int>& nums1, vector<int>& nums2) {
        long long sum1 = 0, sum2 = 0;
        int zero1 = 0, zero2 = 0;

        for(int num : nums1) {
            if(num == 0) zero1++;
            sum1 += num;
        }

        for(int num : nums2) {
            if(num == 0) zero2++;
            sum2 += num;
        }

        long long base1 = sum1 + zero1;
        long long base2 = sum2 + zero2;

        if(zero1 == 0 && base1 < base2) return -1;
        if(zero2 == 0 && base2 < base1) return -1;

        if(zero1 == 0 && zero2 == 0) {
            return sum1 == sum2 ? sum1 : -1;
        }

        return max(base1, base2);
    }
};
