class Solution {
public:
    vector<vector<string>> findMismatchedSegments(string s1, string s2) {
        int n = s1.size();
        vector<vector<string>> result;
        for (int i = 0; i < n;) {
            if (s1[i] == s2[i]) { i++; continue; }
            int j = i;
            while (j < n && s1[j] != s2[j]) j++;
            result.push_back({s1.substr(i, j - i), s2.substr(i, j - i)});
            i = j;
        }
        return result;
    }
};
