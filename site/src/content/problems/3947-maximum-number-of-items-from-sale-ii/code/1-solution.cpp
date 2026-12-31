class Solution {
public:
    int maximumSaleItems(vector<vector<int>>& items, int budget) {
        int n = items.size();
        vector<int> count(n + 1), gifts(n + 1);
        for (auto& it : items) count[it[0]]++;
        for (int f = 1; f <= n; f++)
            for (int m = f; m <= n; m += f) gifts[f] += count[m];

        sort(items.begin(), items.end(),
             [](auto& a, auto& b) { return a[1] < b[1]; });
        long long low = items[0][1], left = budget, total = 0;
        for (auto& it : items) {
            long long price = it[1];
            if (price > 2 * low || price > left) break;
            long long buy = min<long long>(gifts[it[0]] - 1, left / price);
            total += 2 * buy;                  // each copy brings a gift
            left -= buy * price;
        }
        return total + left / low;
    }
};
