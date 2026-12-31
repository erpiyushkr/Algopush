class Solution {
    public int compareBitonicSums(int[] nums) {
        long balance = 0;
        for (int i = 1; i < nums.length; i++) {
            if (nums[i] > nums[i - 1]) balance += nums[i - 1];   // before the peak
            else balance -= nums[i];                             // after the peak
        }
        return balance > 0 ? 0 : balance < 0 ? 1 : -1;
    }
}
