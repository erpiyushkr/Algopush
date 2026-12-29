import java.util.*;

class Solution {
    public List<Integer> findMissingElements(int[] nums) {
        Set<Integer> numSet = new HashSet<>();
        int minNum = Integer.MAX_VALUE;
        int maxNum = Integer.MIN_VALUE;

        for (int num : nums) {
            numSet.add(num);
            minNum = Math.min(minNum, num);
            maxNum = Math.max(maxNum, num);
        }

        List<Integer> result = new ArrayList<>();
        for (int i = minNum; i <= maxNum; i++) {
            if (!numSet.contains(i)) {
                result.add(i);
            }
        }

        return result;
    }
}
