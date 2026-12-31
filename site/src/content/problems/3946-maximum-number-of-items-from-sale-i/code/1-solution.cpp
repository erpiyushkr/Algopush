class Solution {
public:
    int maximumSaleItems(vector<vector<int>>& items, int budget) {
        vector<int> best(budget + 1);
        int cheapest = INT_MAX;
        for (auto& a : items) {
            int value = 0, price = a[1];             // counts the item itself too
            for (auto& b : items) value += b[0] % a[0] == 0;
            for (int b = budget; b >= price; b--)
                best[b] = max(best[b], best[b - price] + value);
            cheapest = min(cheapest, price);
        }
        int answer = 0;
        for (int b = 0; b <= budget; b++)
            answer = max(answer, best[b] + (budget - b) / cheapest);
        return answer;
    }
};
