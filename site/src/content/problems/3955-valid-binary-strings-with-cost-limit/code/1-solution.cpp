class Solution {
    vector<string> result;
    string text;

    void build(int n, int budget) {
        int i = text.size();
        if (i == n) {
            result.push_back(text);
            return;
        }
        text.push_back('0');
        build(n, budget);
        text.pop_back();
        if (i <= budget && (i == 0 || text.back() == '0')) {
            text.push_back('1');
            build(n, budget - i);
            text.pop_back();
        }
    }

public:
    vector<string> generateValidStrings(int n, int k) {
        build(n, k);
        return result;
    }
};
