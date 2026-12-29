class Solution {
    public long zeroFilledSubarray(int[] nums) {
        long result = 0;
        int currentLength = 0;

        for (int num : nums) {
            if (num == 0) {
                currentLength++;
            } else {
                if (currentLength > 0) {
                    result += (long)currentLength * (currentLength + 1) / 2;
                    currentLength = 0;
                }
            }
        }

        // Handle any remaining zeros at the end
        if (currentLength > 0) {
            result += (long)currentLength * (currentLength + 1) / 2;
        }

        return result;
    }
}
