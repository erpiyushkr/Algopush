class Solution {
    public int mirrorFrequency(String s) {
        int[] count = new int[128];
        for (char c : s.toCharArray()) count[c]++;
        int sum = 0;
        for (int i = 0; i < 13; i++) sum += Math.abs(count['a' + i] - count['z' - i]);
        for (int i = 0; i < 5; i++) sum += Math.abs(count['0' + i] - count['9' - i]);
        return sum;
    }
}
