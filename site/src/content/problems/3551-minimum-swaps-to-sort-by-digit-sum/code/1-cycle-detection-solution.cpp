class Solution {
public:
    int digitSum(int x) {
        int sum = 0;
        while (x) {
            sum += x % 10;
            x /= 10;
        }
        return sum;
    }

    int minSwaps(vector<int>& nums) {
        int n = nums.size();
        vector<pair<int, int>> sortedNums;

        for (int i = 0; i < n; ++i)
            sortedNums.emplace_back(nums[i], i);

        sort(sortedNums.begin(), sortedNums.end(), [&](auto& a, auto& b) {
            int sumA = digitSum(a.first);
            int sumB = digitSum(b.first);
            return sumA != sumB ? sumA < sumB : a.first < b.first;
        });

        vector<bool> visited(n, false);
        int swaps = 0;

        for (int i = 0; i < n; ++i) {
            if (visited[i] || sortedNums[i].second == i)
                continue;

            int cycleSize = 0;
            int j = i;
            while (!visited[j]) {
                visited[j] = true;
                j = sortedNums[j].second;
                cycleSize++;
            }
            swaps += (cycleSize - 1);
        }
        return swaps;
    }
};
