class Solution {
public:
    vector<int> findGoodIntegers(int n) {
        unordered_map<int, int> ways;
        for (int a = 1; 2 * a * a * a <= n && a < 1000; a++)
            for (int b = a; b <= 1000 && a * a * a + b * b * b <= n; b++)
                ways[a * a * a + b * b * b]++;
        vector<int> good;
        for (auto& [x, count] : ways)
            if (count >= 2) good.push_back(x);
        sort(good.begin(), good.end());
        return good;
    }
};
