class Solution {
public:
    int mirrorDistance(int n) {
        string str_n = to_string(n);
        string reversed_str = str_n;
        reverse(reversed_str.begin(), reversed_str.end());

        int reversed_n = stoi(reversed_str);
        return abs(n - reversed_n);
    }
};
