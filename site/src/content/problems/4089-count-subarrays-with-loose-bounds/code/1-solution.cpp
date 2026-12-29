class Solution {
public:
    long long countSubarrays(vector<int>& nums, int minK, int maxK) {
        long long answer = 0;
        int run = 0;                      // allowed elements in a row
        for (int x : nums) {
            run = (x >= minK && x <= maxK) ? run + 1 : 0;
            answer += run;
        }
        return answer;
    }
};
