import java.util.*;

class Solution {

    private boolean isPrime(int num) {
        if (num <= 1) return false;
        if (num == 2 || num == 3) return true;
        if (num % 2 == 0 || num % 3 == 0) return false;

        // 6k ± 1 optimization
        for (int i = 5; i * i <= num; i += 6) {
            if (num % i == 0 || num % (i + 2) == 0) {
                return false;
            }
        }
        return true;
    }

    public boolean completePrime(int num) {
        String s = Integer.toString(num);
        int n = s.length();

        Set<Integer> checked = new HashSet<>();

        // Check prefixes with early exit
        for (int i = 0; i < n; i++) {
            int prefix = Integer.parseInt(s.substring(0, i + 1));
            if (!checked.contains(prefix)) {
                if (!isPrime(prefix)) return false;
                checked.add(prefix);
            }
        }

        // Check suffixes with early exit and reuse checked results
        for (int i = n - 1; i >= 0; i--) {
            int suffix = Integer.parseInt(s.substring(i));
            if (!checked.contains(suffix)) {
                if (!isPrime(suffix)) return false;
                checked.add(suffix);
            }
        }

        return true;
    }
}
