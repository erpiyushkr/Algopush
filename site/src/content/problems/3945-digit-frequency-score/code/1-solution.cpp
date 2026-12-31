class Solution {
public:
    int digitFrequencyScore(int n) {
        int score = 0;
        for (; n > 0; n /= 10) score += n % 10;
        return score;
    }
};
