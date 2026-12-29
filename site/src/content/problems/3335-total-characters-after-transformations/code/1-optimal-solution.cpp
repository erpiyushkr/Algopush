class Solution {
public:
    int lengthAfterTransformations(string s, int t) {
        const int MOD = 1e9+7;
        long freq[26] = {0};
        for(char c : s) freq[c-'a']++;

        while(t--) {
            long temp[26] = {0};
            for(int i = 0; i < 26; ++i) {
                if(!freq[i]) continue;
                if(i == 25) { // 'z'
                    temp[0] = (temp[0] + freq[i]) % MOD;
                    temp[1] = (temp[1] + freq[i]) % MOD;
                } else {
                    temp[i+1] = (temp[i+1] + freq[i]) % MOD;
                }
            }
            memcpy(freq, temp, sizeof(temp));
        }

        long res = 0;
        for(long n : freq) res = (res + n) % MOD;
        return res;
    }
};
