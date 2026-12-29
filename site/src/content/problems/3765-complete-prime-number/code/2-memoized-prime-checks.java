import java.util.*;

class Solution {

    private Map<Integer, Boolean> memo = new HashMap<>();

    private boolean isPrime(int num) {
        if (memo.containsKey(num)) {
            return memo.get(num);
        }

        if (num <= 1) {
            memo.put(num, false);
            return false;
        }
        if (num == 2) {
            memo.put(num, true);
            return true;
        }
        if (num % 2 == 0) {
            memo.put(num, false);
            return false;
        }

        for (int i = 3; i * i <= num; i += 2) {
            if (num % i == 0) {
                memo.put(num, false);
                return false;
            }
        }

        memo.put(num, true);
        return true;
    }

    public boolean completePrime(int num) {
        String s = Integer.toString(num);
        int n = s.length();

        Set<Integer> numbersToCheck = new HashSet<>();

        // Collect all prefixes
        StringBuilder prefix = new StringBuilder();
        for (int i = 0; i < n; i++) {
            prefix.append(s.charAt(i));
            numbersToCheck.add(Integer.parseInt(prefix.toString()));
        }

        // Collect all suffixes
        StringBuilder suffix = new StringBuilder();
        for (int i = n - 1; i >= 0; i--) {
            suffix.insert(0, s.charAt(i));
            numbersToCheck.add(Integer.parseInt(suffix.toString()));
        }

        // Check all unique numbers
        for (int number : numbersToCheck) {
            if (!isPrime(number)) {
                return false;
            }
        }

        return true;
    }
}
