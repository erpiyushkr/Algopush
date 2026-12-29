class Solution {
public:
    vector<string> largestString(vector<int>& nums) {
        vector<string> answer;
        for (int x : nums) {
            string s(x >> 25, 'z');            // z is worth 2^25
            for (int bit = 24; bit >= 0; bit--) {
                if (x >> bit & 1) s += char('a' + bit);
            }
            answer.push_back(s);
        }
        return answer;
    }
};
