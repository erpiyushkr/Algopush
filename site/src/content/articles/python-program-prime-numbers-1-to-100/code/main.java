import java.util.*;

class Primes {
    static List<Integer> upTo(int limit) {
        boolean[] crossed = new boolean[limit + 1];
        List<Integer> result = new ArrayList<>();
        for (int p = 2; p <= limit; p++) {
            if (crossed[p]) continue;
            result.add(p);
            for (long m = (long) p * p; m <= limit; m += p)
                crossed[(int) m] = true;        // cross out
        }
        return result;
    }
}
