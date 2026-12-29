class Solution {
    public int mirrorDistance(int n) {
        String str_n = Integer.toString(n);
        StringBuilder sb = new StringBuilder(str_n);
        String reversed_str = sb.reverse().toString();

        int reversed_n = Integer.parseInt(reversed_str);
        return Math.abs(n - reversed_n);
    }
}
