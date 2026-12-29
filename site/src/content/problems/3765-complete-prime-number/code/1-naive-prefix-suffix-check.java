class Solution {

    private boolean isPrime(int num) {
        if (num <= 1) return false;
        if (num == 2) return true;
        if (num % 2 == 0) return false;

        for (int i = 3; i * i <= num; i += 2) {
            if (num % i == 0) return false;
        }
        return true;
    }

    public boolean completePrime(int num) {
        String s = Integer.toString(num);
        int n = s.length();

        // Check all prefixes
        StringBuilder prefix = new StringBuilder();
        for (int i = 0; i < n; i++) {
            prefix.append(s.charAt(i));
            int val = Integer.parseInt(prefix.toString());
            if (!isPrime(val)) return false;
        }

        // Check all suffixes
        StringBuilder suffix = new StringBuilder();
        for (int i = n - 1; i >= 0; i--) {
            suffix.insert(0, s.charAt(i));
            int val = Integer.parseInt(suffix.toString());
            if (!isPrime(val)) return false;
        }

        return true;
    }
}
