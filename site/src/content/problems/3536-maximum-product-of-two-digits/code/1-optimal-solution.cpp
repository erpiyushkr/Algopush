class Solution {
public:
    int maxProduct(int n) {
        string s = to_string(n);
        if(s.size() < 2) return 0;
        vector<int> digits;
        for(char c : s) {
            digits.push_back(c - '0');
        }
        sort(digits.rbegin(), digits.rend());
        return digits[0] * digits[1];
    }
};
