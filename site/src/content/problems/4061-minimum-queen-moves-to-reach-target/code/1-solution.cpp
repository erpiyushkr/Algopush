class Solution {
public:
    int minQueenMoves(vector<int>& source, vector<int>& target) {
        int rows = abs(source[0] - target[0]);
        int cols = abs(source[1] - target[1]);
        if (rows == 0 && cols == 0) return 0;
        if (rows == 0 || cols == 0 || rows == cols) return 1;   // one straight line
        return 2;
    }
};
