class Solution {
public:
    int mirrorFrequency(string s) {
        int count[128] = {};
        for (char c : s) count[(int)c]++;
        int sum = 0;
        for (int i = 0; i < 13; i++) sum += abs(count['a' + i] - count['z' - i]);
        for (int i = 0; i < 5; i++) sum += abs(count['0' + i] - count['9' - i]);
        return sum;
    }
};
