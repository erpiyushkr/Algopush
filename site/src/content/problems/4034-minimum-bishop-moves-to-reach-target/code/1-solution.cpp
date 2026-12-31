class Solution {
public:
    int minBishopMoves(vector<int>& source, vector<int>& target) {
        int rows = abs(source[0] - target[0]);
        int cols = abs(source[1] - target[1]);
        if ((rows + cols) % 2) return -1;   // different colours
        return rows == cols ? 1 : 2;
    }
};
