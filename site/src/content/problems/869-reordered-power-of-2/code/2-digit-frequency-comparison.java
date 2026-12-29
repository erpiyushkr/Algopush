class Solution {
    public boolean reorderedPowerOf2(int n) {
        // Get digit frequency of input n
        int[] freqN = new int[10];
        String s = String.valueOf(n);
        for (char c : s.toCharArray()) {
            freqN[c - '0']++;
        }

        // Compare with all powers of 2
        for (int i = 0; i <= 29; i++) {
            long power = 1L << i;
            String t = String.valueOf(power);
            if (t.length() != s.length()) continue;

            int[] freqPower = new int[10];
            for (char c : t.toCharArray()) {
                freqPower[c - '0']++;
            }

            if (Arrays.equals(freqN, freqPower)) return true;
        }

        return false;
    }
}
