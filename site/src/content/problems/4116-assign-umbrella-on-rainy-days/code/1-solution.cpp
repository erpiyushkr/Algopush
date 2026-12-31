class Solution {
public:
    vector<string> assignUmbrella(vector<int>& rain) {
        int n = rain.size(), alice = 0, bob = 0;
        vector<string> answer(n, "None");
        for (int i = 0; i < n; i++) {
            if (!rain[i]) continue;
            bool both = i + 1 < n && rain[i + 1];
            if (both && alice <= bob) { answer[i] = "Alice"; alice++; }
            else { answer[i] = "Bob"; bob++; }
        }
        return answer;
    }
};
