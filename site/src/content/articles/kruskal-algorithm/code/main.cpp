#include <algorithm>
#include <array>
#include <numeric>
#include <vector>
using namespace std;

struct Groups {
    vector<int> leader;
    Groups(int n) : leader(n) { iota(leader.begin(), leader.end(), 0); }
    int find(int x) {
        while (leader[x] != x) x = leader[x] = leader[leader[x]];
        return x;
    }
    bool join(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;            // would close a circle
        leader[a] = b;
        return true;
    }
};

// edges: {weight, a, b}. Returns -1 if the graph is not connected.
long long kruskal(int n, vector<array<int, 3>> edges) {
    sort(edges.begin(), edges.end());
    Groups groups(n);
    long long total = 0;
    int taken = 0;
    for (auto& [weight, a, b] : edges)
        if (groups.join(a, b)) { total += weight; taken++; }
    return taken == n - 1 ? total : -1;
}
