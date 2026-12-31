#include <climits>
#include <vector>
using namespace std;
struct Edge { int from, to, weight; };

// An empty result means: there is a negative cycle.
vector<long long> bellmanFord(int n, const vector<Edge>& edges, int start) {
    const long long INF = LLONG_MAX;
    vector<long long> dist(n, INF);
    dist[start] = 0;
    for (int round = 0; round < n; round++) {
        bool changed = false;
        for (const Edge& e : edges) {
            if (dist[e.from] == INF) continue;        // not reached yet
            if (dist[e.from] + e.weight < dist[e.to]) {
                dist[e.to] = dist[e.from] + e.weight;
                changed = true;
            }
        }
        if (!changed) return dist;
    }
    return {};             // round V still found something better
}
