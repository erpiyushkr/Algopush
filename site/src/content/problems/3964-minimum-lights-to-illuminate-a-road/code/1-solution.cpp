class Solution {
public:
    int minLights(vector<int>& lights) {
        int n = lights.size(), answer = 0;
        vector<int> change(n + 1, 0);
        for (int i = 0; i < n; i++) {
            if (lights[i] == 0) continue;
            change[max(0, i - lights[i])]++;
            change[min(n - 1, i + lights[i]) + 1]--;
        }
        for (int i = 1; i < n; i++) change[i] += change[i - 1];   // bulbs per position

        for (int i = 0; i < n; ) {
            if (change[i] > 0) {
                i++;
            } else {
                answer++;                                         // bulb at i + 1
                i += 3;
            }
        }
        return answer;
    }
};
