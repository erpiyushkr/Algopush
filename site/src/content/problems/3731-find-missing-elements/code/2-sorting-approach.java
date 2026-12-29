import java.util.*;

class Solution {
    public List<Integer> findMissingElements(int[] nums) {
        Arrays.sort(nums);
        int minNum = nums[0];
        int maxNum = nums[nums.length - 1];

        List<Integer> result = new ArrayList<>();
        int expected = minNum;

        for (int num : nums) {
            while (expected < num) {
                result.add(expected);
                expected++;
            }
            expected = num + 1;
        }

        return result;
    }
}
