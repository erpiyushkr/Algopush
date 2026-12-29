import java.util.*;

class Solution {
    public boolean reorderedPowerOf2(int n) {
        // Precompute all powers of 2 from 2^0 to 2^29
        Set<String> powerSet = new HashSet<>();
        for (int i = 0; i <= 29; i++) {
            long num = 1L << i;
            char[] chars = String.valueOf(num).toCharArray();
            Arrays.sort(chars);
            powerSet.add(new String(chars));
        }

        // Process input n
        char[] arr = String.valueOf(n).toCharArray();
        Arrays.sort(arr);
        return powerSet.contains(new String(arr));
    }
}
