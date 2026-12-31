class Solution {
public:
    long long minArraySum(vector<int>& nums) {
        int M = *max_element(nums.begin(), nums.end());
        vector<char> present(M + 1);
        for (int x : nums) present[x] = 1;
        vector<int> smallest(M + 1);                 // smallest divisor in the array
        for (int d = 1; d <= M; d++) {
            if (!present[d] || smallest[d]) continue;
            for (int x = d; x <= M; x += d)
                if (!smallest[x]) smallest[x] = d;
        }
        long long sum = 0;
        for (int x : nums) sum += smallest[x];
        return sum;
    }
};
