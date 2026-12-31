#include <vector>
using namespace std;
typedef vector<vector<int>> Table;

vector<int> safeOrder(vector<int> free, const Table& holds, const Table& need) {
    int n = holds.size(), m = free.size();
    vector<int> order;
    vector<bool> done(n, false);
    bool found = true;
    while (found) {
        found = false;
        for (int p = 0; p < n; p++) {
            if (done[p]) continue;
            bool fits = true;
            for (int r = 0; r < m; r++) fits = fits && need[p][r] <= free[r];
            if (!fits) continue;
            for (int r = 0; r < m; r++) free[r] += holds[p][r];
            done[p] = found = true;
            order.push_back(p);
        }
    }
    if ((int)order.size() < n) order.clear();   // unsafe
    return order;
}

bool canGrant(int p, const vector<int>& request, vector<int> available,
              Table holds, Table need) {
    for (size_t r = 0; r < request.size(); r++) {
        if (request[r] > need[p][r] || request[r] > available[r]) return false;
        available[r] -= request[r];
        holds[p][r] += request[r];
        need[p][r] -= request[r];
    }
    return !safeOrder(available, holds, need).empty();
}
