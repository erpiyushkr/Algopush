class Solution {
    public int minAdjacentSwaps(int[] nums, int a, int b) {
        long swaps = 0, mid = 0, high = 0;
        for (int x : nums) {
            if (x < a) {
                swaps += mid + high;             // must pass all of them
            } else if (x <= b) {
                swaps += high;
                mid++;
            } else {
                high++;
            }
        }
        return (int) (swaps % 1_000_000_007);
    }
}
