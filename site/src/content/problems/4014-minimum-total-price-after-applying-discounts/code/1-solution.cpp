class Solution {
public:
    double minPrice(vector<int>& prices, vector<int>& discounts) {
        sort(prices.rbegin(), prices.rend());
        sort(discounts.rbegin(), discounts.rend());
        long long total = 0;                          // in hundredths
        for (size_t i = 0; i < prices.size(); i++) {
            int d = i < discounts.size() ? discounts[i] : 0;
            total += (long long)prices[i] * (100 - d);
        }
        return total / 100.0;
    }
};
