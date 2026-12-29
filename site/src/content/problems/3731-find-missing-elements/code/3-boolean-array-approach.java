class Solution {
    public List<Integer> findMissingElements(int[] nums) {
        int minNum = Integer.MAX_VALUE;
        int maxNum = Integer.MIN_VALUE;

        for (int num : nums) {
            minNum = Math.min(minNum, num);
            maxNum = Math.max(maxNum, num);
        }

        int rangeSize = maxNum - minNum + 1;
        boolean[] present = new boolean[rangeSize];

        for (int num : nums) {
            present[num - minNum] = true;
        }

        List<Integer> result = new ArrayList<>();
        for (int i = 0; i < rangeSize; i++) {
            if (!present[i]) {
                result.add(i + minNum);
            }
        }

        return result;
    }
}
