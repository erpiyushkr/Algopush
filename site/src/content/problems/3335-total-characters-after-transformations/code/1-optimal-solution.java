class Solution {
    public int lengthAfterTransformations(String s, int t) {
        final int MOD = 1000000007;
        long[] freq = new long[26];
        for(char c : s.toCharArray())
            freq[c-'a']++;

        while(t-- > 0) {
            long[] temp = new long[26];
            for(int i=0; i<26; i++) {
                if(freq[i] == 0) continue;
                if(i == 25) {
                    temp[0] = (temp[0] + freq[i]) % MOD;
                    temp[1] = (temp[1] + freq[i]) % MOD;
                } else {
                    temp[i+1] = (temp[i+1] + freq[i]) % MOD;
                }
            }
            freq = temp;
        }

        long res = 0;
        for(long n : freq) res = (res + n) % MOD;
        return (int)res;
    }
}
