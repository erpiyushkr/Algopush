class Solution {
public:
    int maxDifference(string s) {
        int freq[26] = {0};
        for (char c : s) {
            freq[c - 'a']++;
        }

        int maxOdd = INT_MIN;
        int minEven = INT_MAX;

        for (int count : freq) {
            if (count == 0) continue;
            if (count % 2 == 1) {
                if (count > maxOdd) maxOdd = count;
            } else {
                if (count < minEven) minEven = count;
            }
        }

        return maxOdd - minEven;
    }
};
