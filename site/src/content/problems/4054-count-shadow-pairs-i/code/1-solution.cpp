class Solution {
public:
    long long shadowPairs(vector<int>& nums) {
        vector<pair<int, int>> stack;          // value, number of copies
        long long pairs = 0;
        int open = 0;
        for (int x : nums) {
            while (!stack.empty() && stack.back().first > x) {
                open -= stack.back().second;
                stack.pop_back();
            }
            if (stack.empty() || stack.back().first != x) stack.push_back({x, 0});
            pairs += open - stack.back().second;
            stack.back().second++;
            open++;
        }
        return pairs;
    }
};
