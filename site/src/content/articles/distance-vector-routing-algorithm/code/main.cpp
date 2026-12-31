#include <algorithm>
#include <vector>
using namespace std;
const int INF = 1000000000;

// cost[r][v] is INF if there is no link. Returns the final distances.
vector<vector<int>> distanceVectors(const vector<vector<int>>& cost) {
    int n = cost.size();
    vector<vector<int>> dist = cost;
    for (int r = 0; r < n; r++) dist[r][r] = 0;
    while (true) {
        vector<vector<int>> next = dist;             // uses only the old lists
        for (int r = 0; r < n; r++)
            for (int v = 0; v < n; v++) {
                if (v == r || cost[r][v] == INF) continue;
                for (int t = 0; t < n; t++)
                    if (dist[v][t] < INF)
                        next[r][t] = min(next[r][t], cost[r][v] + dist[v][t]);
            }
        if (next == dist) return dist;
        dist = next;
    }
}
