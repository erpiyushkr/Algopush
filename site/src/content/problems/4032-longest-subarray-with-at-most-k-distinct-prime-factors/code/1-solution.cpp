class Solution {
    static vector<int> buildTable() {
        const int M = 100000;
        vector<int> spf(M + 1, 0);                  // smallest prime factor
        for (int p = 2; p <= M; p++) {
            if (spf[p]) continue;
            for (int q = p; q <= M; q += p) {
                if (!spf[q]) spf[q] = p;
            }
        }
        return spf;
    }

public:
    int longestSubarray(vector<int>& nums, int k) {
        static const vector<int> spf = buildTable();
        vector<int> count(100001, 0);
        int distinct = 0, left = 0, best = 0;

        auto change = [&](int x, int delta) {
            while (x > 1) {
                int p = spf[x];
                if (delta == 1 && count[p] == 0) distinct++;
                count[p] += delta;
                if (delta == -1 && count[p] == 0) distinct--;
                while (x % p == 0) x /= p;          // use each prime once
            }
        };

        for (int right = 0; right < (int)nums.size(); right++) {
            change(nums[right], 1);
            while (distinct > k) change(nums[left++], -1);
            best = max(best, right - left + 1);
        }
        return best;
    }
};
