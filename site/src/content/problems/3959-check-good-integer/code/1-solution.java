class Solution {
    public boolean checkGoodInteger(int n) {
        int total = 0;
        for (; n > 0; n /= 10) {
            int d = n % 10;
            total += d * (d - 1);      // square minus digit
        }
        return total >= 50;
    }
}
