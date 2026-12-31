class Solution {
public:
    bool canRemoveAll(vector<int>& types, vector<int>& colors, vector<int>& groupSize) {
        struct Block { int type, color, count; };
        vector<Block> stack;
        for (size_t i = 0; i < types.size(); i++) {
            if (!stack.empty() && stack.back().type == types[i] && stack.back().color == colors[i])
                stack.back().count++;
            else
                stack.push_back({types[i], colors[i], 1});
            if (stack.back().count == groupSize[types[i]]) stack.pop_back();   // full group
        }
        return stack.empty();
    }
};
