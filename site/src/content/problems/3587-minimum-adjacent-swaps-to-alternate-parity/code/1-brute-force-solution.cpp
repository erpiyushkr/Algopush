#include <vector>
#include <algorithm>
#include <climits>

using namespace std;

class Solution {
public:
    int minSwaps(vector<int>& nums) {
        int n = nums.size();
        int evenCount = 0, oddCount = 0;
        for (int num : nums) {
            if (num % 2 == 0) evenCount++;
            else oddCount++;
        }

        if (abs(evenCount - oddCount) > 1) return -1;

        vector<int> indices(n);
        for (int i = 0; i < n; i++) indices[i] = i;

        int minSwaps = INT_MAX;
        do {
            // Check if permutation has alternating parity
            bool valid = true;
            for (int i = 1; i < n; i++) {
                int a = nums[indices[i-1]];
                int b = nums[indices[i]];
                if ((a % 2) == (b % 2)) {
                    valid = false;
                    break;
                }
            }
            if (!valid) continue;

            // Calculate adjacent swaps to achieve this permutation
            vector<int> arr = indices;
            int swaps = 0;
            for (int i = 0; i < n; i++) {
                for (int j = 0; j < n - 1 - i; j++) {
                    if (arr[j] > arr[j+1]) {
                        swap(arr[j], arr[j+1]);
                        swaps++;
                    }
                }
            }
            minSwaps = min(minSwaps, swaps);
        } while (next_permutation(indices.begin(), indices.end()));

        return (minSwaps == INT_MAX) ? -1 : minSwaps;
    }
};
