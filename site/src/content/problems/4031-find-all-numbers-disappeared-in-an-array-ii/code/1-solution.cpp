class Solution {
public:
    vector<vector<int>> findDisappearedNumbers(vector<int>& nums, int lower, int upper) {
        vector<bool> present(100001, false);
        for (int x : nums) present[x] = true;

        vector<vector<int>> answer;
        for (int x = lower; x <= upper; x++) {
            if (present[x]) continue;
            int start = x;
            while (x <= upper && !present[x]) x++;
            answer.push_back({start, x - 1});    // x is present or past the end
        }
        return answer;
    }
};
