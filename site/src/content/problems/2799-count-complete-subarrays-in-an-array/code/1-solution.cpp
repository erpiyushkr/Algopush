class Solution {
public:
    int countCompleteSubarrays(vector<int>& nums) {
        int count = 0;
        unordered_map<int, int> mp;
        for (int num : nums) {
            mp[num]++;
        }
        int totalDistinct = mp.size();

        for (int i = 0; i < nums.size(); i++) {
            unordered_map<int, int> temp;
            for (int j = i; j < nums.size(); j++) {
                temp[nums[j]]++;
                if (temp.size() == totalDistinct)
                    count++;
            }
        }
        return count;
    }
};
