class Solution {
    public int countValidPrefixes(String s) {
        int balance = 0, count = 0;          // ones minus zeros
        for (char c : s.toCharArray()) {
            balance += c == '1' ? 1 : -1;
            if (Math.abs(balance) <= 1) count++;
        }
        return count;
    }
}
