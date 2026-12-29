class Solution {
public:
    long long countSubarrays(vector<int>& nums, int k) {
        long long count = 0;
        int maxE = *max_element(begin(nums),end(nums));
        vector<int> indices;

        for(int i = 0; i < nums.size(); i++) {
            if(nums[i] == maxE) {
                indices.push_back(i);
            }

            int size = indices.size();
            if(size >= k) {
                int last_index = indices[size-k];
                count += last_index + 1;
            }
        }
        return count;
    }
};
// TC: O(n)
// SC: O(m) where m is number of max elements
