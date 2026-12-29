class Solution {
public:
    vector<int> findMissingElements(vector<int>& nums) {
        sort(nums.begin(), nums.end());
        int minNum = nums[0];
        int maxNum = nums.back();

        vector<int> result;
        int expected = minNum;

        for (int num : nums) {
            while (expected < num) {
                result.push_back(expected);
                expected++;
            }
            expected = num + 1;
        }

        return result;
    }
};
