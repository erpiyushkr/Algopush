class Solution {
public:
  int minSwaps(vector<int>& nums) {
    vector<pair<int, int>> arr;
    for (int i = 0; i < nums.size(); ++i) {
      int sum = 0, n = nums[i];
      while (n) {
        sum += n % 10;
        n /= 10;
      }
      arr.emplace_back(sum, nums[i]);
    }

    sort(arr.begin(), arr.end(), [](auto& a, auto& b) {
      return a.first == b.first ? a.second < b.second : a.first < b.first;
    });

    unordered_map<int, int> posMap;
    for (int i = 0; i < arr.size(); ++i)
      posMap[arr[i].second] = i;

    int swaps = 0;
    for (int i = 0; i < nums.size(); ++i) {
      while (posMap[nums[i]] != i) {
        swap(nums[i], nums[posMap[nums[i]]]);
        swaps++;
      }
    }
    return swaps;
  }
};
