class Solution {
    public long shadowPairs(int[] nums) {
        int[] value = new int[nums.length], copies = new int[nums.length];
        int top = -1, open = 0;
        long pairs = 0;
        for (int x : nums) {
            while (top >= 0 && value[top] > x) open -= copies[top--];
            if (top < 0 || value[top] != x) {
                value[++top] = x;
                copies[top] = 0;
            }
            pairs += open - copies[top];
            copies[top]++;
            open++;
        }
        return pairs;
    }
}
