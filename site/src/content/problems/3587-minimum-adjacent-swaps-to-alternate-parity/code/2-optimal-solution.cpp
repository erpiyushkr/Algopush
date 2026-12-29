#include <vector>
#include <cmath>
#include <algorithm>
#include <climits>

using namespace std;

class Solution {
private:
    // Merge sort helper to count inversions
    long long mergeAndCount(vector<int>& arr, int left, int mid, int right) {
        vector<int> temp(right - left + 1);
        int i = left, j = mid + 1, k = 0;
        long long inversions = 0;

        while (i <= mid && j <= right) {
            if (arr[i] <= arr[j]) {
                temp[k++] = arr[i++];
            } else {
                temp[k++] = arr[j++];
                inversions += (mid - i + 1);  // Count inversions
            }
        }

        while (i <= mid) temp[k++] = arr[i++];
        while (j <= right) temp[k++] = arr[j++];

        for (int idx = 0; idx < k; idx++) {
            arr[left + idx] = temp[idx];
        }

        return inversions;
    }

    long long mergeSortAndCount(vector<int>& arr, int left, int right) {
        long long inversions = 0;
        if (left < right) {
            int mid = left + (right - left) / 2;
            inversions += mergeSortAndCount(arr, left, mid);
            inversions += mergeSortAndCount(arr, mid + 1, right);
            inversions += mergeAndCount(arr, left, mid, right);
        }
        return inversions;
    }

public:
    int minSwaps(vector<int>& nums) {
        int n = nums.size();
        int evenCount = 0, oddCount = 0;
        vector<int> evenIndices, oddIndices;

        // Count parities and record indices
        for (int i = 0; i < n; i++) {
            if (nums[i] % 2 == 0) {
                evenCount++;
                evenIndices.push_back(i);
            } else {
                oddCount++;
                oddIndices.push_back(i);
            }
        }

        // Check feasibility
        if (abs(evenCount - oddCount) > 1) {
            return -1;
        }

        long long minSwaps = LONG_LONG_MAX;

        // Pattern 1: Start with even (even-odd-even...)
        if (evenCount >= oddCount) {
            vector<int> positions(n);
            // Assign even positions: 0, 2, 4,...
            for (int j = 0; j < evenIndices.size(); j++) {
                positions[evenIndices[j]] = 2 * j;
            }
            // Assign odd positions: 1, 3, 5,...
            for (int j = 0; j < oddIndices.size(); j++) {
                positions[oddIndices[j]] = 2 * j + 1;
            }
            minSwaps = min(minSwaps, mergeSortAndCount(positions, 0, n-1));
        }

        // Pattern 2: Start with odd (odd-even-odd...)
        if (oddCount >= evenCount) {
            vector<int> positions(n);
            // Assign odd positions: 0, 2, 4,...
            for (int j = 0; j < oddIndices.size(); j++) {
                positions[oddIndices[j]] = 2 * j;
            }
            // Assign even positions: 1, 3, 5,...
            for (int j = 0; j < evenIndices.size(); j++) {
                positions[evenIndices[j]] = 2 * j + 1;
            }
            minSwaps = min(minSwaps, mergeSortAndCount(positions, 0, n-1));
        }

        return minSwaps;
    }
};
