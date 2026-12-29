class Solution {
    public boolean checkDivisibility(int n) {
        String num_str = Integer.toString(n);
        int sum = 0;
        int product = 1;

        for (char c : num_str.toCharArray()) {
            int digit = c - '0';
            sum += digit;
            product *= digit;
        }

        int total = sum + product;
        return (n % total == 0);
    }
}
