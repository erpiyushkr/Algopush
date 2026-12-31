#include <algorithm>
#include <queue>
#include <vector>
using namespace std;

long long maxFlow(vector<vector<int>> room, int source, int target) {
    int n = room.size();
    long long flow = 0;
    while (true) {
        vector<int> before(n, -1);
        before[source] = source;
        queue<int> waiting;
        waiting.push(source);
        while (!waiting.empty() && before[target] < 0) {   // shortest path with room
            int a = waiting.front();
            waiting.pop();
            for (int b = 0; b < n; b++)
                if (before[b] < 0 && room[a][b] > 0) { before[b] = a; waiting.push(b); }
        }
        if (before[target] < 0) return flow;
        int amount = room[before[target]][target];
        for (int b = target; b != source; b = before[b])
            amount = min(amount, room[before[b]][b]);
        for (int b = target; b != source; b = before[b]) {
            room[before[b]][b] -= amount;
            room[b][before[b]] += amount;                  // may be taken back later
        }
        flow += amount;
    }
}
