class Solution {
public:
    int countValidPrefixes(string s) {
        int balance = 0, count = 0;          // ones minus zeros
        for (char c : s) {
            balance += c == '1' ? 1 : -1;
            if (abs(balance) <= 1) count++;
        }
        return count;
    }
};
