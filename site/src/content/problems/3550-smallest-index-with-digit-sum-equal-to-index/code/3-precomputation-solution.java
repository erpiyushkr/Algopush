class Solution {
    public int smallestIndex(int[] nums) {
        int[] digitSums = new int[1001];
        for(int i = 0; i <= 1000; i++) {
            int n = i, sum = 0;
            while(n > 0) {
                sum += n % 10;
                n /= 10;
            }
            digitSums[i] = sum;
        }

        for(int i = 0; i < nums.length; i++) {
            if(nums[i] <= 1000 && digitSums[nums[i]] == i)
                return i;
        }
        return -1;
    }
}
