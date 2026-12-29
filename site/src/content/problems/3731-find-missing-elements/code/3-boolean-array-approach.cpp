class Solution {
public:
    vector<int> findMissingElements(vector<int>& nums) {
        int minNum = *min_element(nums.begin(), nums.end());
        int maxNum = *max_element(nums.begin(), nums.end());
        int rangeSize = maxNum - minNum + 1;

        vector<bool> present(rangeSize, false);
        for (int num : nums) {
            present[num - minNum] = true;
        }

        vector<int> result;
        for (int i = 0; i < rangeSize; i++) {
            if (!present[i]) {
                result.push_back(i + minNum);
            }
        }

        return result;
    }
};
