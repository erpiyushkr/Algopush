#include <vector>
using namespace std;

// numbers must be sorted. An empty result means: there is no such pair.
vector<int> pairWithSum(const vector<int>& numbers, long long target) {
    int left = 0, right = (int)numbers.size() - 1;
    while (left < right) {
        long long total = (long long)numbers[left] + numbers[right];
        if (total == target) return {numbers[left], numbers[right]};
        if (total < target) left++;      // too small: we need a larger number
        else right--;                    // too large: we need a smaller number
    }
    return {};
}
