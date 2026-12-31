class Solution {
public:
    int minOperations(string s1, string s2) {
        int n = s1.size(), cost = 0;
        if (n == 1 && s1 == "1" && s2 == "0") return -1;
        auto clear = [&](int i) { return i < n && s1[i] == '1' && s2[i] == '0'; };
        for (int i = 0; i < n; i++) {
            if (s1[i] == s2[i]) continue;
            if (s1[i] == '0') cost++;                 // set one position
            else if (clear(i + 1)) cost++, i++;       // two at once
            else cost += 2;                           // needs help from a neighbour
        }
        return cost;
    }
};
