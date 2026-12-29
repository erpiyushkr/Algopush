class Solution {
public:
    string pushDominoes(string dominoes) {
        int n = dominoes.size();
        queue<int> q;
        vector<int> time(n, -1);
        vector<char> force(n, '.');

        // Initialize queue with pushed dominoes
        for (int i = 0; i < n; ++i) {
            if (dominoes[i] != '.') {
                q.push(i);
                time[i] = 0;
                force[i] = dominoes[i];
            }
        }

        // Process dominoes level by level
        while (!q.empty()) {
            int i = q.front();
            q.pop();

            if (force[i] == 'L' && i > 0) {
                if (time[i-1] == -1) {
                    time[i-1] = time[i] + 1;
                    force[i-1] = 'L';
                    q.push(i-1);
                } else if (time[i-1] == time[i] + 1) {
                    force[i-1] = '.';
                }
            } else if (force[i] == 'R' && i < n-1) {
                if (time[i+1] == -1) {
                    time[i+1] = time[i] + 1;
                    force[i+1] = 'R';
                    q.push(i+1);
                } else if (time[i+1] == time[i] + 1) {
                    force[i+1] = '.';
                }
            }
        }

        return string(force.begin(), force.end());
    }
};
