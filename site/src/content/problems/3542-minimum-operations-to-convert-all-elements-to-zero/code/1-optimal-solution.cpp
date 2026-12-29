class Solution {
public:
    int minOperations(vector<int>& nums) {
        vector<int> open;  // strictly increasing values
        int operations = 0;

        for (int num : nums) {
            // A smaller number ends every larger open value
            while (!open.empty() && open.back() > num) {
                open.pop_back();
            }
            if (num == 0) continue;
            // An equal value on top is covered by the same operation
            if (open.empty() || open.back() < num) {
                open.push_back(num);
                operations++;
            }
        }

        return operations;
    }
};
